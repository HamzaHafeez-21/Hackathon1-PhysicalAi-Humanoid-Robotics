---
sidebar_position: 2
---

# Chapter 4.2: From Language to Actions with LLMs

We've successfully converted spoken language into text using Whisper. Now, we face the next challenge: how do we turn a text command like "robot, go to the kitchen" into a sequence of actions that our robot can understand and execute? This is where Large Language Models (LLMs) come in. We can leverage the powerful reasoning capabilities of an LLM to parse the user's intent and map it to a specific, structured command that our ROS 2 system can process.

The core idea is to use the LLM not as a conversational chatbot, but as a **structured data generator**. We will give the LLM a natural language command and a set of "tools" or functions that it is allowed to call, and we will ask it to respond in a specific format, like JSON.

## Designing the LLM Prompt

The key to getting reliable, structured output from an LLM is **prompt engineering**. Our prompt needs to be very clear about the task, the expected output format, and the available robot capabilities.

Let's imagine our robot has a navigation system (like Nav2) that can accept goals. We can define a "tool" for the LLM called `goToLocation`. Our prompt will instruct the LLM that if the user asks the robot to go somewhere, it should use this tool.

Here is an example of a system prompt you could use with an LLM like GPT-4:

```text
You are the central command unit for a humanoid robot. Your task is to interpret user commands and translate them into a specific JSON format.

You have access to the following functions:
1. `goToLocation(location_name)`: Moves the robot to a predefined location. The available locations are: "kitchen", "living room", "home office".

The user will provide a command. You must respond with a single JSON object containing the function to be called and its parameters.

If the user's command cannot be mapped to any of the available functions, respond with:
{"error": "Command not understood."}
```

By setting this context, we are constraining the LLM's output. When we now send a user message like "Hey robot, can you please head over to the kitchen?", the LLM, following our instructions, should respond with the following JSON:

```json
{
  "function": "goToLocation",
  "parameters": {
    "location_name": "kitchen"
  }
}
```

This structured output is something our Python code can easily parse and act upon.

## A Python Example: The Command Router Node

Now let's create a ROS 2 node that will take the transcribed text from Whisper, send it to an LLM, parse the JSON response, and then trigger a ROS 2 action based on the result.

This example will use the `openai` Python library and will assume that the Nav2 stack is exposing a `NavigateToPose` action server.

```python
#
# A ROS 2 node that uses an LLM to route commands.
#

import rclpy
from rclpy.node import Node
from std_msgs.msg import String
from rclpy.action import ActionClient
from nav2_msgs.action import NavigateToPose
import openai
import json

# --- Predefined Locations ---
# In a real system, these would come from a map or config file.
KNOWN_LOCATIONS = {
    "kitchen": (-2.5, 1.0, 0.0), # (x, y, orientation_z)
    "living room": (3.0, 2.5, 0.0),
    "home office": (0.5, -1.5, 0.0)
}

class CommandRouterNode(Node):

    def __init__(self):
        super().__init__('command_router_node')
        
        # 1. Subscriber to get transcribed text
        self.transcription_subscriber = self.create_subscription(
            String,
            '/transcription',
            self.transcription_callback,
            10
        )
        
        # 2. Action client to send navigation goals
        self.nav_action_client = ActionClient(self, NavigateToPose, 'navigate_to_pose')

        # 3. OpenAI API Key (should be set as an environment variable)
        openai.api_key = "YOUR_API_KEY"

    def transcription_callback(self, msg):
        user_command = msg.data
        self.get_logger().info(f'Received command: "{user_command}"')
        
        # Send the command to the LLM
        try:
            response = openai.ChatCompletion.create(
                model="gpt-4",
                messages=[
                    {"role": "system", "content": "You are a robot command router..."}, # The full system prompt
                    {"role": "user", "content": user_command}
                ]
            )
            
            # Extract and parse the JSON response
            json_response = json.loads(response.choices[0].message.content)
            self.execute_command(json_response)
            
        except Exception as e:
            self.get_logger().error(f"Error processing command: {e}")

    def execute_command(self, command_json):
        if command_json.get("function") == "goToLocation":
            location = command_json["parameters"]["location_name"]
            
            if location in KNOWN_LOCATIONS:
                self.get_logger().info(f"Command recognized: Navigating to {location}")
                
                # Create and send the navigation goal
                goal_msg = NavigateToPose.Goal()
                goal_msg.pose.header.frame_id = 'map'
                goal_msg.pose.pose.position.x = KNOWN_LOCATIONS[location][0]
                goal_msg.pose.pose.position.y = KNOWN_LOCATIONS[location][1]
                goal_msg.pose.pose.orientation.z = KNOWN_LOCATIONS[location][2]
                
                self.nav_action_client.wait_for_server()
                self.nav_action_client.send_goal_async(goal_msg)
            else:
                self.get_logger().warn(f"Location '{location}' is unknown.")
        else:
            self.get_logger().error("Command not understood or function is invalid.")

def main(args=None):
    rclpy.init(args=args)
    node = CommandRouterNode()
    rclpy.spin(node)
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### How It Works:

1.  **Subscription:** The node subscribes to a `/transcription` topic, where we expect our Whisper node to be publishing transcribed text.
2.  **LLM Call:** When a command is received, it is sent to the LLM via the OpenAI API, along with our carefully crafted system prompt.
3.  **JSON Parsing:** The code parses the JSON response from the LLM.
4.  **Command Execution:** It checks the `function` name. If it's `goToLocation`, it looks up the coordinates for the specified location and creates a `NavigateToPose` action goal.
5.  **Action Goal:** Finally, it sends the goal to the Nav2 action server, which will trigger the robot's navigation system.

This node acts as the brain connecting language to action. It demonstrates how an LLM can be used as a powerful natural language parser to make our robot far more intuitive and flexible to control.