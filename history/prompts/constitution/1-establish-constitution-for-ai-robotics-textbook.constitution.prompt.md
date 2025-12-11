---
id: 1
title: Establish Constitution for AI Robotics Textbook
stage: constitution
date: 2025-12-11
surface: agent
model: gemini-cli
feature: none
branch: main
user: unspecified
command: /sp.constitution
labels: [constitution, setup, docusaurus]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests:
  - none
---

## Prompt

/sp.constitution "Physical AI & Humanoid Robotics Textbook. Core Replication Rules: Build a Docusaurus site exactly matching the reference book's structure and style at https://ai-native.panaversity.org/docs/SDD-RI-Fundamentals/spec-kit-plus-hands-on. Navbar: Title 'Physical AI & Humanoid Robotics – Hands-On' on left (no logo), search bar center, GitHub repo link icon on right. Sidebar: Left-positioned, collapsible categories (type: 'category'), auto-TOC, items like 'intro' and nested chapter items. Theme: Infima classic, primary #0D7EAF, secondary #00A676, font 'Inter'. Modes: Light/dark toggle, default light. Code Blocks: Prism GitHub (light) and Dracula (dark), line highlighting, copy buttons, language tags. Admonitions: tip, note, warning, danger, 2-3 per chapter. Layout: 860px max width centered. Footer: three columns; Docs, Community, More; copyright 2025 Panaversity. Content Rules: Hands-on style with short paragraphs, numbered steps, bullet lists, runnable code, practical examples. Cover simulation/control topics: ROS 2 nodes/topics/services/actions, rclpy, URDF humanoids, Gazebo physics/sensors, Unity rendering, NVIDIA Isaac Sim/VSLAM/Nav2, Whisper voice-to-action, LLM planning to ROS sequences, capstone humanoid. Learning outcomes: physical AI, ROS 2 mastery, Gazebo/Unity simulation, Isaac development, humanoid design, GPT integration. Weekly structure: Weeks 1-2 foundations/sensors; 3-5 ROS2; 6-7 Gazebo/Unity; 8-10 Isaac; 11-12 humanoids; 13 conversational AI. Assessments: ROS package, Gazebo sim, Isaac pipeline, capstone humanoid. Hardware tables: Digital Twin (RTX 4070 Ti, i7, 64GB RAM, Ubuntu 22.04), Edge Kit (Jetson Orin Nano $249, RealSense D435i $349, ReSpeaker $69, total $700), Robot Labs (Unitree Go2, Hiwonder humanoid, G1 premium), Cloud (AWS g5.2xlarge $1.50/hr, total $205/quarter). Strict Front-End Only: Pure static Docusaurus site."

## Response snapshot

I have successfully updated the project constitution at `.specify/memory/constitution.md` to version 1.0.0, establishing the core principles for the "Physical AI & Humanoid Robotics Textbook" project. I also created the necessary prompt history record.

## Outcome

- ✅ Impact: Established the foundational principles and governance for the project.
- 🧪 Tests: No tests were run.
- 📁 Files: 
  - Modified: `.specify/memory/constitution.md`
  - Created: `history/prompts/constitution/1-establish-constitution-for-ai-robotics-textbook.constitution.prompt.md`
- 🔁 Next prompts: The user can now proceed with generating specs, plans, or tasks based on this constitution.
- 🧠 Reflection: The initial script execution for PHR creation failed due to using an incorrect script and parameters. I successfully fell back to the manual creation process, which involved creating the directory and then the file. This highlights the importance of robust fallback mechanisms.

## Evaluation notes (flywheel)

- Failure modes observed: Incorrect shell script usage.
- Graders run and results: N/A
- Prompt variant (if applicable): N/A
- Next experiment: N/A
