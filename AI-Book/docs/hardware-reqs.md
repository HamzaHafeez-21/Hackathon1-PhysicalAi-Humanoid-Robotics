---
sidebar_position: 6
---

# Hardware Requirements

While this textbook focuses on simulation, which can be run on a standard desktop computer, the ultimate goal of Physical AI is to deploy on real hardware. Bridging the "sim-to-real" gap requires an understanding of the hardware that powers modern robotics and AI. This section provides an overview of the hardware you would need to move the projects from this book into the physical world.

The hardware is broken down into three categories: the development/simulation machine, the robot's onboard computer, and the physical robot platform itself.

## Development & Simulation Machine

This is the computer where you will be doing most of your development, running simulations, and training AI models. For the topics covered in this book, especially the use of Isaac Sim, a powerful GPU is the most critical component.

| Component | Minimum Requirement | Recommended Specification | Notes |
| :--- | :--- | :--- | :--- |
| **Operating System** | Ubuntu 22.04 | Ubuntu 22.04 | ROS 2 and NVIDIA's tools have the best support on Ubuntu. |
| **CPU** | Intel Core i5 / AMD Ryzen 5 | Intel Core i7 / AMD Ryzen 7 | More cores help with compiling code and running multiple nodes. |
| **RAM** | 16 GB | 32 GB or more | Simulations, especially with high-fidelity assets, are memory-intensive. |
| **GPU** | NVIDIA RTX 20-series (e.g., RTX 2060) | NVIDIA RTX 30-series or 40-series (e.g., RTX 3080 or higher) | An NVIDIA GPU is mandatory for Isaac Sim and Isaac ROS. |
| **Storage** | 512 GB SSD | 1 TB NVMe SSD | Fast storage is crucial for loading large simulation environments. |

## Onboard Computer (The Robot's Brain)

Once you move to a physical robot, you can't carry a desktop computer around with it. The robot needs a compact, power-efficient, yet powerful onboard computer to run its software. This is where embedded systems like the NVIDIA Jetson series shine.

| Platform | Key Features | Best For | Estimated Cost |
| :--- | :--- | :--- | :--- |
| **NVIDIA Jetson Orin Nano** | 8-core ARM CPU, 1024-core Ampere GPU | Entry-level AI projects, basic perception tasks. | ~$499 |
| **NVIDIA Jetson AGX Orin** | 12-core ARM CPU, 2048-core Ampere GPU, more RAM | High-performance perception, running multiple AI models, VSLAM. | ~$1999 |
| **Raspberry Pi 5** | 4-core ARM CPU, no integrated GPU | Basic ROS 2 nodes, simple control loops. Not suitable for AI. | ~$80 |

The Jetson platform is highly recommended as it allows you to run the GPU-accelerated Isaac ROS packages directly on the robot, providing a massive performance boost for perception tasks.

## Humanoid Robot Platforms

This is the most exciting and most expensive part of the equation. Commercial humanoid robot platforms are complex pieces of engineering and represent a significant investment.

| Platform | Type | Key Features | Target Audience |
| :--- | :--- | :--- | :--- |
| **Unitree H1** | Full-size Humanoid | High torque joints, 3D LiDAR, depth camera. | Research, advanced hobbyists. |
| **Agility Robotics Digit** | Bipedal Robot | Designed for logistics, includes arms for manipulation. | Commercial, industrial research. |
| **TurtleBot 4** | Wheeled Robot | ROS 2 native, affordable, great for learning navigation. | Beginners, education. |

While a full-size humanoid is the ultimate goal, a wheeled platform like the TurtleBot 4 is an excellent and much more accessible starting point for learning ROS 2 navigation and interaction in the physical world. Almost all the concepts in this book, from Nav2 to voice commands, can be applied to a TurtleBot.

:::danger A Word on Cost and Safety
Moving into physical robotics is a serious commitment. The costs associated with the hardware can be substantial, running into thousands or even tens of thousands of dollars for a capable humanoid platform.

**Safety is paramount.** A full-size humanoid robot is not a toy. It is a powerful machine that can cause serious injury or damage if it malfunctions. Always operate in a clear, controlled environment. Understand the robot's emergency stop procedures before you even turn it on. Start with simple, slow movements and always have a plan for how to safely disable the robot. **Never work alone with a powerful robot.**
:::

The journey from simulation to reality is challenging but incredibly rewarding. It's the moment when all the code, models, and theories become tangible, and you see your creation take its first steps in the real world.