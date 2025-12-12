# Task Breakdown: Docusaurus Textbook

**Spec**: `specs/003-docusaurus-textbook/spec.md`
**Plan**: `specs/003-docusaurus-textbook/plan.md`

This document breaks down the implementation of the Docusaurus textbook into discrete, verifiable tasks.

---

### Phase 1: Project Scaffolding & Configuration

| Task ID | Description | Acceptance Criteria |
|---|---|---|
| **T-01** | Initialize a new Docusaurus classic project in a directory named `AI-Book` | - A new directory `AI-Book` is created. <br> - The directory contains a fresh Docusaurus installation. <br> - `npm install` completes successfully inside `AI-Book`. |
| **T-02** | Configure `docusaurus.config.ts` with project details | - `title` is set to "Physical AI & Humanoid Robotics – Hands-On with ROS 2, Gazebo, NVIDIA Isaac, and VLA". <br> - `tagline` is set to "Bridging the Gap Between Digital Brains and Physical Bodies – Simulate, Control, and Deploy Embodied AI". <br> - `url` is updated appropriately. <br> - `baseUrl` is set to `/`. <br> - Prism theme is set to `github` for light mode and `dracula` for dark mode. |
| **T-03** | Create the complete sidebar structure in `sidebars.ts` | - The `tutorialSidebar` object is created. <br> - It contains the exact nested structure of chapters and documents as defined in the spec. <br> - The file is free of syntax errors. |
| **T-04** | Create all required directories and empty markdown files | - All chapter directories (`chapter-1` to `chapter-5`) are created inside `docs`. <br> - All specified markdown files (`intro.md`, `ros2-fundamentals.md`, etc.) are created in their respective directories with a placeholder title (e.g., `# ROS 2 Fundamentals`). |

---

### Phase 2: Content Population

| Task ID | Description | Acceptance Criteria |
|---|---|---|
| **T-05** | Populate `docs/intro.md` | - Content provides an overview of Physical AI, prerequisites, and learning outcomes. <br> - Word count is between 400-800 words. <br> - Includes a `tip` admonition. |
| **T-06** | Populate `docs/chapter-1/ros2-fundamentals.md` | - Explains ROS 2 architecture (nodes, topics, etc.). <br> - Includes a Python code example. <br> - Includes a Mermaid diagram of the architecture. <br> - Word count is between 400-800 words. |
| **T-07** | Populate `docs/chapter-1/rclpy-python.md` | - Covers creating packages, launch files, and using `colcon build`. <br> - Includes runnable code examples. <br> - Word count is between 400-800 words. |
| **T-08** | Populate `docs/chapter-1/urdf-humanoids.md` | - Explains URDF for bipedal robots. <br> - Includes YAML examples for joint configuration. <br> - Includes a `warning` admonition about model complexity. <br> - Word count is between 400-800 words. |
| **T-09** | Populate `docs/chapter-2/gazebo-physics.md` | - Covers setting up gravity and collision properties. <br> - Includes a Gazebo launch file example. <br> - Word count is between 400-800 words. |
| **T-10** | Populate `docs/chapter-2/unity-rendering.md`| - Content provides an overview of the Unity rendering basics. <br> - Word count is between 400-800 words. |
| **T-11**| Populate `docs/chapter-2/sensor-sims.md` | - Explains LiDAR, depth camera, and IMU simulation. <br> - Includes configuration snippets. <br> - Word count is between 400-800 words. |
| **T-12**| Populate `docs/chapter-3/isaac-sim.md` | - Details photorealistic simulation with USD assets. <br> - Includes Python scripting examples for Isaac Sim. <br> - Word count is between 400-800 words. |
| **T-13**| Populate `docs/chapter-3/isaac-ros.md` | - Focuses on VSLAM and hardware acceleration. <br> - Includes code for using Isaac ROS gems. <br> - Word count is between 400-800 words. |
| **T-14**| Populate `docs/chapter-3/nav2-planning.md` | - Discusses bipedal path planning. <br> - Provides Nav2 configuration examples. <br> - Word count is between 400-800 words. |
| **T-15**| Populate `docs/chapter-4/whisper-voice.md` | - Provides instructions for installing Whisper. <br> - Includes a Python example for transcription. <br> - Word count is between 400-800 words. |
| **T-16**| Populate `docs/chapter-4/llm-ros-actions.md` | - Shows how to convert LLM output into ROS action sequences. <br> - Includes a Python example. <br> - Word count is between 400-800 words. |
| **T-17**| Populate `docs/chapter-4/multi-modal.md` | - Discusses fusing speech, vision, and gesture inputs. <br> - Includes a conceptual Mermaid diagram. <br> - Word count is between 400-800 words. |
| **T-18**| Populate `docs/chapter-5/autonomous-humanoid.md`| - Describes the capstone project. <br> - Includes a `note` admonition. <br> - Word count is between 400-800 words. |
| **T-19**| Populate `docs/chapter-5/projects-eval.md` | - Outlines assessment criteria for projects. <br> - Word count is between 400-800 words. |
| **T-20**| Populate `docs/hardware-reqs.md` | - Includes tables for GPU, Jetson, and robot hardware. <br> - Includes a `danger` admonition about costs and safety. <br> - Word count is between 400-800 words. |
| **T-21**| Populate `docs/conclusion.md` | - Summarizes the book and suggests next steps. <br> - Includes a `note` admonition. <br> - Word count is between 400-800 words. |

---

### Phase 3: Theming & Verification

| Task ID | Description | Acceptance Criteria |
|---|---|---|
| **T-22** | Apply custom styling in `src/css/custom.css` | - Max-width of the main content area is set to 860px. <br> - Colors and fonts are updated to match the project constitution. |
| **T-23** | Verify the build and functionality | - `npm run build` completes without errors in the `AI-Book` directory. <br> - All sidebar links are clickable and navigate to the correct page. <br> - A visual check confirms that content, code blocks, and admonitions render correctly on at least 3 pages. |
