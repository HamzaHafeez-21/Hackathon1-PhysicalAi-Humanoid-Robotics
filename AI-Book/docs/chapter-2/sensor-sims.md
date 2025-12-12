---
sidebar_position: 3
---

# Chapter 2.3: Simulating a Robot's Senses

A robot is only as good as its ability to perceive its environment. For a humanoid to navigate, avoid obstacles, and interact with the world, it needs a suite of sensors. Simulating these sensors accurately is one of the most important jobs of a robotics simulator. It allows us to develop and test perception and control algorithms before deploying them on a physical system.

Gazebo provides a rich set of sensor plugins that can be attached to a robot's links in a URDF or SDF file. These plugins generate synthetic sensor data and publish it to ROS 2 topics, mimicking the behavior of their real-world counterparts. Let's explore three of the most critical sensors for a humanoid robot.

## 1. The IMU: Sensing Orientation and Motion

An **Inertial Measurement Unit (IMU)** is the foundation of a humanoid's sense of balance. It typically combines an accelerometer (measuring linear acceleration) and a gyroscope (measuring angular velocity) to provide an estimate of the robot's orientation (roll, pitch, yaw) and motion.

In Gazebo, we can add an IMU sensor to a link (like the robot's torso) using a `<sensor>` tag.

```xml
<gazebo reference="torso_link">
  <sensor name="torso_imu" type="imu">
    <always_on>true</always_on>
    <update_rate>100</update_rate>
    <visualize>true</visualize>
    <plugin name="imu_plugin" filename="libgazebo_ros_imu_sensor.so">
      <ros>
        <namespace>/imu</namespace>
        <topic>data</topic>
      </ros>
      <initial_orientation_as_reference>false</initial_orientation_as_reference>
    </plugin>
  </sensor>
</gazebo>
```

Let's break down this configuration snippet:
-   **`type="imu"`**: Specifies the sensor type.
-   **`update_rate`**: The frequency (in Hz) at which the sensor will generate data. 100 Hz is a common rate for IMUs.
-   **`plugin`**: This is where the magic happens. We load the `libgazebo_ros_imu_sensor.so` plugin, which is a pre-built Gazebo plugin that simulates an IMU and publishes its data to a ROS 2 topic.
-   **`<ros>` block**: This configures the ROS 2 interface. The data will be published on the `/imu/data` topic as a `sensor_msgs/Imu` message.

The plugin also allows for adding realistic noise to the sensor data, which is crucial for developing robust state estimation algorithms.

## 2. The Depth Camera: Seeing in 3D

A depth camera (or RGB-D camera) is a key sensor for navigation and object recognition. It provides two pieces of information for each pixel: the color (like a normal camera) and the distance from the camera to that point in the scene. This creates a "point cloud," a 3D representation of the world.

Here's how to configure a depth camera sensor in Gazebo:

```xml
<gazebo reference="head_link">
  <sensor type="depth" name="head_depth_camera">
    <update_rate>20.0</update_rate>
    <camera name="head">
      <horizontal_fov>1.047</horizontal_fov>
      <image>
        <width>640</width>
        <height>480</height>
        <format>R8G8B8</format>
      </image>
      <clip>
        <near>0.1</near>
        <far>10.0</far>
      </clip>
    </camera>
    <plugin name="depth_camera_plugin" filename="libgazebo_ros_camera.so">
       <ros>
        <namespace>/head_camera</namespace>
        <topic>image_raw</topic>
        <camera_info_topic>camera_info</camera_info_topic>
        <point_cloud_topic>points</point_cloud_topic>
      </ros>
    </plugin>
  </sensor>
</gazebo>
```

Key configuration points include:
-   **`type="depth"`**: Defines this as a depth camera.
-   **`<camera>` block**: Specifies the camera's intrinsic parameters, such as its field of view (FOV), image resolution, and clipping distances (the minimum and maximum range it can see).
-   **`plugin`**: We use the `libgazebo_ros_camera.so` plugin, which is a versatile plugin for all camera types. It will publish the color image, the depth image, and a 3D point cloud to different ROS 2 topics.

## 3. LiDAR: Mapping the Environment

**Light Detection and Ranging (LiDAR)** is another popular sensor for mapping and localization. A LiDAR sensor spins around, shooting out laser beams and measuring the time it takes for them to return. This produces a 2D or 3D scan of the environment.

A 2D LiDAR is often mounted on a robot's torso or head to get a 360-degree view of the surroundings, which is excellent for creating 2D maps for navigation.

```xml
<gazebo reference="torso_link">
  <sensor type="ray" name="laser_scanner">
    <ray>
      <scan>
        <horizontal>
          <samples>360</samples>
          <resolution>1</resolution>
          <min_angle>-3.14159</min_angle>
          <max_angle>3.14159</max_angle>
        </horizontal>
      </scan>
      <range>
        <min>0.10</min>
        <max>30.0</max>
        <resolution>0.01</resolution>
      </range>
    </ray>
    <plugin name="laser_plugin" filename="libgazebo_ros_ray_sensor.so">
      <ros>
        <namespace>/scan</namespace>
        <topic>scan</topic>
      </ros>
    </plugin>
  </sensor>
</gazebo>
```

In this snippet:
-   **`type="ray"`**: This is Gazebo's generic type for laser-based sensors.
-   **`<scan>` block**: Defines the properties of the laser scan, such as the number of samples (360 samples over 360 degrees gives a 1-degree resolution) and the angular range.
-   **`plugin`**: The `libgazebo_ros_ray_sensor.so` plugin handles the physics of raycasting and publishes the resulting data as a `sensor_msgs/LaserScan` message.

By combining these simulated sensors, we can give our virtual robot the same perceptual capabilities as a physical one, allowing us to build and test sophisticated autonomy software in a rich and realistic virtual world.