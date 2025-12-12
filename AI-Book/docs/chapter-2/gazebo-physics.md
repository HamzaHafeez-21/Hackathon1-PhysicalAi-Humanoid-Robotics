---
sidebar_position: 1
---

# Chapter 2.1: Simulating Reality with Gazebo Physics

In the last chapter, we defined the *what* of our robot using URDF—its links, joints, and physical dimensions. Now, we need to place it in a world where it can move, fall, and interact. This is the role of a physics simulator, and for this book, our primary tool will be **Gazebo**.

Gazebo is a powerful 3D robotics simulator that allows for the simulation of complex robots in realistic indoor and outdoor environments. Crucially, it includes a high-performance physics engine (by default, the Open Dynamics Engine, or ODE) that simulates gravity, friction, and collisions. This lets us test our control algorithms in a safe, fast, and repeatable virtual environment before deploying them on a physical robot.

## From URDF to Simulation: The SDF Format

While ROS uses URDF to describe a robot's kinematics, Gazebo uses a more comprehensive format called the **Simulation Description Format (SDF)**. SDF can describe everything about a simulation: robots, lights, static objects, and even physics properties like gravity.

Fortunately, we don't need to rewrite our robot description. Gazebo provides tools that can convert a URDF file into an SDF file on the fly. However, to get the most out of Gazebo's physics engine, we can add a `<gazebo>` tag to our URDF file to specify Gazebo-specific properties.

For example, we can add a `<gazebo>` tag to a link to define its material for a more realistic appearance and to set physics properties like friction.

```xml
<link name="foot_link">
  <!-- ... visual, collision, inertial tags ... -->

  <gazebo reference="foot_link">
    <material>Gazebo/Grey</material>
    <mu1>1.0</mu1>  <!-- Coefficient of static friction -->
    <mu2>1.0</mu2>  <!-- Coefficient of dynamic friction -->
    <kp>1000000.0</kp> <!-- Contact stiffness -->
    <kd>100.0</kd>     <!-- Contact damping -->
  </gazebo>
</link>
```

These parameters are critical for simulating realistic contact dynamics. For a humanoid's foot, high friction is essential for stable walking, as it prevents slipping. The `kp` and `kd` values help define how "hard" or "bouncy" a collision is, which is vital for simulating a stable stance.

## Setting Up a World with Gravity

A simulation isn't just a robot; it's a **world**. In Gazebo, a world is an SDF file that defines the environment, including the lighting, the ground plane, and the global physics properties.

Here is a simple world file that defines a ground plane and sets the gravity vector:

```xml
<!-- simple_world.world -->
<?xml version="1.0" ?>
<sdf version="1.6">
  <world name="default">
    <!-- Set the gravity for the world -->
    <gravity>0 0 -9.81</gravity>

    <include>
      <uri>model://ground_plane</uri>
    </include>

    <include>
      <uri>model://sun</uri>
    </include>

  </world>
</sdf>
```

This world file sets the gravity to -9.81 m/s² on the Z-axis, simulating Earth's gravity. It also includes two pre-defined models from Gazebo's model library: a ground plane for our robot to stand on and a sun for lighting.

## Launching Gazebo with Your Robot

To bring everything together, we use a ROS 2 **launch file**. A launch file is a Python script that allows you to start and configure multiple nodes—and simulators—at once. It's the standard way to run a complex robotics application.

Here is an example of a launch file that starts Gazebo with our simple world and spawns our humanoid robot model into it.

```python
#
# Launches Gazebo and spawns a robot.
#

import os
from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch.actions import IncludeLaunchDescription
from launch.launch_description_sources import PythonLaunchDescriptionSource
from launch_ros.actions import Node

def generate_launch_description():

    # Path to the Gazebo-ROS package
    pkg_gazebo_ros = get_package_share_directory('gazebo_ros')
    # Path to our robot's package
    pkg_my_robot = get_package_share_directory('my_first_package')

    # Path to the world file
    world_path = os.path.join(pkg_my_robot, 'worlds', 'simple_world.world')
    # Path to the URDF file
    urdf_path = os.path.join(pkg_my_robot, 'urdf', 'my_humanoid.urdf')

    # Start Gazebo with the specified world
    gazebo = IncludeLaunchDescription(
        PythonLaunchDescriptionSource(
            os.path.join(pkg_gazebo_ros, 'launch', 'gazebo.launch.py')
        ),
        launch_arguments={'world': world_path}.items(),
    )

    # Node to spawn the robot model from the URDF file
    spawn_entity = Node(
        package='gazebo_ros',
        executable='spawn_entity.py',
        arguments=['-topic', 'robot_description', '-entity', 'my_humanoid'],
        output='screen'
    )

    # Node to publish the robot's state (joint positions, etc.)
    robot_state_publisher = Node(
        package='robot_state_publisher',
        executable='robot_state_publisher',
        output='screen',
        arguments=[urdf_path]
    )

    return LaunchDescription([
        gazebo,
        robot_state_publisher,
        spawn_entity,
    ])
```

This launch file does three key things:
1.  **Launches Gazebo:** It includes another launch file from the `gazebo_ros` package, passing our custom world file as an argument.
2.  **Publishes Robot Description:** It starts the `robot_state_publisher` node, which reads the URDF file and publishes it to the `/robot_description` topic.
3.  **Spawns the Robot:** It runs the `spawn_entity.py` script, which listens to the `/robot_description` topic and spawns the received model into the running Gazebo simulation.

By running this launch file, you will see Gazebo open with a ground plane, and your robot model will appear, likely falling over due to gravity if no controllers are active. This is simulation in action! In the next section, we'll look at an alternative rendering engine, Unity.