import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Chapter 1: ROS 2 Fundamentals',
      items: [
        'chapter-1/ros2-fundamentals',
        'chapter-1/rclpy-python',
        'chapter-1/urdf-humanoids',
      ],
    },
    {
      type: 'category',
      label: 'Chapter 2: Simulation Environments',
      items: [
        'chapter-2/gazebo-physics',
        'chapter-2/unity-rendering',
        'chapter-2/sensor-sims',
      ],
    },
    {
      type: 'category',
      label: 'Chapter 3: NVIDIA Isaac Platform',
      items: [
        'chapter-3/isaac-sim',
        'chapter-3/isaac-ros',
        'chapter-3/nav2-planning',
      ],
    },
    {
      type: 'category',
      label: 'Chapter 4: AI and Robotics Integration',
      items: [
        'chapter-4/whisper-voice',
        'chapter-4/llm-ros-actions',
        'chapter-4/multi-modal',
      ],
    },
    {
      type: 'category',
      label: 'Chapter 5: Autonomous Humanoid',
      items: [
        'chapter-5/autonomous-humanoid',
        'chapter-5/projects-eval',
      ],
    },
    'hardware-reqs',
    'conclusion',
  ],
};

export default sidebars;
