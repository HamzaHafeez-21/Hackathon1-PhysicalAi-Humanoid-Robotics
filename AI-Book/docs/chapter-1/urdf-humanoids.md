---
sidebar_position: 3
---

# Chapter 1.3: Describing Humanoids with URDF

Now that we understand how to create ROS 2 nodes and packages, it's time to give our AI a body. In ROS, robot models are defined using the **Unified Robot Description Format (URDF)**. URDF is an XML-based format that describes a robot's physical structure as a tree of **links** connected by **joints**.

-   **Links:** These are the rigid parts of the robot, like the torso, upper arm, or foot. They have physical properties such as mass, inertia, and visual and collision geometry.
-   **Joints:** These define the relationship between links. They specify how one link can move relative to another, such as a revolute (rotating) joint for an elbow or a prismatic (sliding) joint.

For a humanoid robot, this structure becomes a complex hierarchy, starting from a base link (like the torso or pelvis) and branching out to the head, arms, and legs.

## Defining Links and Joints

Let's look at a simplified example of a URDF file for a single robot leg. It consists of a thigh link connected to a shin link by a knee joint.

```xml
<?xml version="1.0"?>
<robot name="simple_humanoid">

  <!-- Thigh Link -->
  <link name="thigh_link">
    <visual>
      <geometry>
        <cylinder length="0.4" radius="0.05"/>
      </geometry>
      <origin xyz="0 0 0.2" rpy="0 0 0"/>
      <material name="blue"/>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.4" radius="0.05"/>
      </geometry>
      <origin xyz="0 0 0.2" rpy="0 0 0"/>
    </collision>
    <inertial>
      <mass value="1.0"/>
      <inertia ixx="1.0" ixy="0.0" ixz="0.0" iyy="1.0" iyz="0.0" izz="1.0"/>
    </inertial>
  </link>

  <!-- Knee Joint -->
  <joint name="knee_joint" type="revolute">
    <parent link="thigh_link"/>
    <child link="shin_link"/>
    <origin xyz="0 0 0.4"/>
    <axis xyz="0 1 0"/>
    <limit lower="-2.0" upper="0.0" effort="10" velocity="1.0"/>
  </joint>

  <!-- Shin Link -->
  <link name="shin_link">
    <visual>
      <geometry>
        <cylinder length="0.3" radius="0.04"/>
      </geometry>
      <origin xyz="0 0 0.15" rpy="0 0 0"/>
      <material name="red"/>
    </visual>
    <collision>
       <geometry>
        <cylinder length="0.3" radius="0.04"/>
      </geometry>
      <origin xyz="0 0 0.15" rpy="0 0 0"/>
    </collision>
    <inertial>
      <mass value="0.8"/>
      <inertia ixx="1.0" ixy="0.0" ixz="0.0" iyy="1.0" iyz="0.0" izz="1.0"/>
    </inertial>
  </link>

</robot>
```

In this example, we define the `thigh_link` and `shin_link` with their visual appearance (a blue cylinder), collision geometry, and inertial properties. The `knee_joint` connects them, specifying that `shin_link` is the child of `thigh_link`. The joint is `revolute`, rotating around the Y-axis, and has defined limits to prevent it from bending backward.

## Using YAML for Configuration

While URDF is great for defining the robot's structure, managing properties like joint limits, dynamics, or controller configurations directly in the XML can become cumbersome. A common practice is to use YAML files to store these parameters, keeping the URDF focused on the core structure.

For example, you might have a `joint_config.yaml` file that defines the PID gains for a joint controller:

```yaml
# joint_config.yaml
knee_joint_controller:
  type: "effort_controllers/JointPositionController"
  joint: knee_joint
  pid:
    p: 100.0
    i: 0.01
    d: 10.0
```

This separation of concerns makes the robot description more modular and easier to manage. Your ROS 2 launch files can then load this YAML file and apply the parameters to the appropriate controller nodes.

## The Challenge of Bipedal Locomotion

:::warning Complexity Ahead
Creating a URDF for a humanoid is just the first step. Bipedal (two-legged) walking is one of the most challenging problems in robotics. Unlike wheeled robots, humanoids are dynamically unstable; they are constantly in a state of controlled falling. Simulating the physics and developing the control algorithms for stable walking requires a deep understanding of dynamics, control theory, and sensor feedback. The models for a full humanoid can have dozens of links and joints, and managing this complexity is a significant engineering challenge.
:::

A full humanoid URDF will extend the simple leg example into a complete tree. You will have a `base_link` (pelvis), which connects to a `torso_link`. The torso then branches to the arm and neck links. The pelvis also connects to the two leg chains.

Tools like RViz (the ROS 2 visualizer) are indispensable for this work. RViz can subscribe to a `robot_description` topic, which contains your URDF content, and render a 3D model of your robot. This allows you to inspect the model, verify that joints are positioned and oriented correctly, and debug your description without needing a physical robot.

In the next chapter, we will bring this robot model to life by loading it into a physics-based simulator, Gazebo, where we can apply forces and test its stability in a virtual world.