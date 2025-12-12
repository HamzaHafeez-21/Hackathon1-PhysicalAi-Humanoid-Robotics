---
sidebar_position: 1
---

# Chapter 1.1: ROS 2 Fundamentals

Welcome to the core of modern robotics development: the Robot Operating System 2 (ROS 2). Before we can make our humanoid walk or talk, we need to understand its central nervous system. ROS 2 is not a traditional operating system but a flexible framework of tools, libraries, and conventions that simplifies the task of creating complex and robust robot behavior. It’s the glue that connects our robot's sensors, actuators, and decision-making logic.

## The ROS 2 Graph: A Network of Nodes

The fundamental concept in ROS 2 is the "ROS Graph." Imagine it as a network of independent programs, called **nodes**, that communicate with each other. Each node is responsible for a single, specific task. For example, one node might be responsible for reading data from a laser scanner, another for controlling the wheel motors, and a third for planning a path. This modularity is a cornerstone of ROS, as it allows for reusability and fault tolerance. If one node crashes, the rest of the system can often continue to function.

These nodes communicate using a publish-subscribe model, which we'll explore next. The entire system is managed by a ROS 2 daemon that facilitates discovery and communication between these nodes.

### Key Communication Mechanisms

There are four primary ways nodes can communicate with each other. Understanding them is key to mastering ROS 2.

1.  **Topics:** This is the most common communication method. Topics are named buses over which nodes send and receive messages. A node **publishes** messages to a topic, and any number of other nodes can **subscribe** to that topic to receive those messages. This is a one-to-many communication pattern, perfect for continuous data streams like sensor readings or robot state.

2.  **Services:** When you need a direct request-response interaction, you use a service. A service has two parts: a **server** (or provider) that performs a task and provides a result, and a **client** that requests the task and waits for the result. This is a many-to-one, synchronous communication, ideal for tasks like "get the robot's current position" or "trigger the camera."

3.  **Actions:** Actions are designed for long-running tasks that provide feedback. Like services, they have a client and a server. However, when an action client sends a **goal** to an action server (e.g., "navigate to the kitchen"), the server doesn't just return a final result. It also provides a continuous stream of **feedback** (e.g., "distance to goal: 5 meters") and can be cancelled mid-task.

4.  **Parameters:** Parameters are configurable values associated with a node. They allow you to change a node's behavior without rewriting its code. For example, you could have a parameter for a robot's top speed or the name of a topic to subscribe to.

## Visualizing the Architecture

A simple publisher-subscriber relationship can be visualized to better understand the data flow. One node, the "talker," publishes a string message to a topic, and another node, the "listener," subscribes to that topic to receive it.

```mermaid
graph TD
    subgraph ROS 2 System
        A[Node: /talker] -- "Publishes to" --> B(Topic: /chatter);
        B -- "Delivers Message to" --> C[Node: /listener];
    end
    style A fill:#f9f,stroke:#333,stroke-width:2px
    style C fill:#ccf,stroke:#333,stroke-width:2px
```

## A Simple Python Example: Publisher Node

Let's see what this looks like in practice. Here is a simple "talker" node written in Python using the `rclpy` library. This node publishes a "Hello World" message with a counter to the `/chatter` topic every second.

```python
# First, import the rclpy library and the String message type
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class MinimalPublisher(Node):

    def __init__(self):
        # Initialize the node with the name 'minimal_publisher'
        super().__init__('minimal_publisher')
        # Create a publisher on the 'chatter' topic for String messages
        self.publisher_ = self.create_publisher(String, 'chatter', 10)
        # Create a timer that calls the timer_callback function every 1 second
        timer_period = 1.0
        self.timer = self.create_timer(timer_period, self.timer_callback)
        self.i = 0

    def timer_callback(self):
        # Create a new String message
        msg = String()
        # Set the message data
        msg.data = 'Hello World: %d' % self.i
        # Publish the message
        self.publisher_.publish(msg)
        # Log the published message to the console
        self.get_logger().info('Publishing: "%s"' % msg.data)
        self.i += 1

def main(args=None):
    # Initialize the rclpy library
    rclpy.init(args=args)
    # Create an instance of our publisher node
    minimal_publisher = MinimalPublisher()
    # 'spin' the node, which keeps it running and allows it to process callbacks
    rclpy.spin(minimal_publisher)
    # Destroy the node explicitly
    minimal_publisher.destroy_node()
    # Shutdown the rclpy library
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

This simple example demonstrates several key concepts: initializing a node, creating a publisher, defining a message type, and using a timer to publish periodically. In the next section, we will learn how to create a subscriber to receive these messages and how to build and run this code as part of a complete ROS 2 package.