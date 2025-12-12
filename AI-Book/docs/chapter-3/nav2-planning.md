---
sidebar_position: 3
---

# Chapter 3.3: Bipedal Path Planning with Nav2

Once a robot knows where it is in the world (thanks to a localization system like VSLAM) and has a map of its environment, the next logical step is to move from point A to point B. This is the domain of the **ROS 2 Navigation Stack**, commonly known as **Nav2**. Nav2 is a powerful, highly configurable system that provides everything a robot needs for autonomous navigation, from global path planning to local obstacle avoidance.

While Nav2 was originally designed for wheeled robots, its modular architecture makes it adaptable for other types of robots, including humanoids. However, applying Nav2 to a bipedal robot introduces a unique set of challenges that we must address in our configuration.

## The Nav2 Architecture

Nav2 is not a single node but a collection of servers that work together:

1.  **BT Navigator Server:** This server orchestrates the entire navigation process using Behavior Trees. It receives a goal and uses the behavior tree to call upon the other servers to achieve it.
2.  **Planner Server:** Responsible for finding a valid global path from the robot's current location to the goal. It operates on a map and tries to find the shortest, safest path.
3.  **Controller Server:** Responsible for local navigation. It takes the global path from the planner and computes safe velocity commands to send to the robot's motion control system, while actively avoiding local obstacles that may not have been on the original map.
4.  **Smoother Server:** Can be used to smooth out the path from the planner, making it more feasible for a robot to follow.
5.  **Map Server:** Provides the map of the environment to the rest of the stack.

## Configuring Nav2 for a Humanoid

The key difference between a wheeled robot and a humanoid is how they move. A wheeled robot can typically turn in place or follow a smooth curve. A humanoid's motion is more constrained; it has a larger turning radius and cannot follow sharp turns easily. The local planner (the controller server) is where we must account for this.

The default local planner in Nav2 is the DWB (Dynamic Window Approach) controller, which is excellent for wheeled robots. For a humanoid, we might need to use a different algorithm or heavily tune the DWB parameters.

Here is an example of a `nav2_params.yaml` configuration file, highlighting the key parameters for adapting Nav2 to a bipedal robot.

```yaml
# nav2_params.yaml
controller_server:
  ros__parameters:
    # Use the DWB local planner
    controller_plugin: "dwb_core::DWBLocalPlanner"
    
    # General DWB parameters
    DWBLocalPlanner:
      # Kinematic Parameters: These are critical for humanoids!
      # We assume the robot cannot move sideways (holonomic)
      holonomic_robot: false
      
      # Maximum and minimum velocities
      max_vel_x: 0.5  # m/s
      min_vel_x: 0.1
      max_vel_y: 0.0  # Cannot move sideways
      min_vel_y: 0.0
      max_vel_theta: 0.4 # rad/s
      min_vel_theta: 0.1
      acc_lim_x: 1.0
      acc_lim_y: 0.0
      acc_lim_theta: 0.5

      # Path Tolerance: How far the robot can stray from the global path
      xy_goal_tolerance: 0.25 # meters
      yaw_goal_tolerance: 0.1 # radians

      # Trajectory Generation Parameters
      # How far into the future to simulate trajectories
      sim_time: 2.0

planner_server:
  ros__parameters:
    # Use the default NavFn global planner
    planner_plugin: "nav2_navfn_planner::NavFnPlanner"
    NavFnPlanner:
      allow_unknown: true # Allow planning through unknown space
      tolerance: 0.5      # How close to a goal the planner must get

# Costmap configurations
# The local costmap is used by the controller for obstacle avoidance
local_costmap:
  ros__parameters:
    update_frequency: 5.0
    publish_frequency: 2.0
    width: 3
    height: 3
    resolution: 0.05
    robot_radius: 0.4 # CRITICAL: This must match your robot's footprint
    plugins: ["obstacle_layer", "inflation_layer"]
    obstacle_layer:
      plugin: "nav2_costmap_2d::ObstacleLayer"
      enabled: True
      observation_sources: "laser_scan_sensor"
      laser_scan_sensor: {
        sensor_frame: "laser_frame", 
        data_type: "LaserScan", 
        topic: "/scan", 
        marking: True, 
        clearing: True
      }
```

### Key Configuration Points for Bipeds:

-   **`holonomic_robot: false`**: This is the most important parameter. It tells the local planner that the robot is non-holonomic, meaning it cannot move sideways. This fundamentally changes how the planner generates valid trajectories.
-   **`max_vel_y: 0.0`**: We explicitly set the maximum sideways velocity to zero.
-   **`robot_radius`**: This parameter in the local costmap is used to define the robot's footprint for collision checking. For a humanoid, this should be set to the radius of the circle that encloses the robot's body. An incorrect value here will cause the robot to either get stuck or collide with obstacles.
-   **Tuning Velocities**: The maximum and minimum translational and rotational velocities need to be carefully tuned to match the capabilities of the humanoid's walking gait.

By carefully configuring the local planner and the costmaps, we can adapt the powerful Nav2 stack to provide intelligent path planning for our bipedal robot. The output of Nav2 is a `geometry_msgs/Twist` message, which contains the desired linear and angular velocities. This message would then be consumed by a lower-level motion control node that translates these desired velocities into specific joint commands for the legs to execute a walking motion.