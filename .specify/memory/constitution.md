<!--
Sync Impact Report:
- Version change: 1.0.0 (initial)
- List of modified principles: All principles established from user prompt.
- Added sections: Core Principles, Technology Stack and Style, Content and Structure, Governance.
- Removed sections: All placeholder sections removed.
- Templates requiring updates:
  - ✅ .specify/templates/plan-template.md
  - ✅ .specify/templates/spec-template.md
  - ✅ .specify/templates/tasks-template.md
- Follow-up TODOs: None.
-->

# Physical AI & Humanoid Robotics Textbook Constitution

This constitution outlines the core principles for the development of the "Physical AI & Humanoid Robotics Textbook" Docusaurus site. It ensures strict adherence to the specified structure, style, and content, creating a high-quality, consistent learning experience.

## Core Principles

### I. Strict Docusaurus Replication
The project MUST be a pure static Docusaurus site. The structure and style MUST exactly match the reference book's implementation at [https://ai-native.panaversity.org/docs/SDD-RI-Fundamentals/spec-kit-plus-hands-on](https://ai-native.panaversity.org/docs/SDD-RI-Fundamentals/spec-kit-plus-hands-on). No backend or server-side logic is permitted.

### II. Prescribed Visual & Thematic Style
The visual identity is non-negotiable and must be implemented as follows:
- **Theme:** Use the Infima classic theme.
- **Color Palette:** Primary color MUST be `#0D7EAF` and secondary color MUST be `#00A676`.
- **Typography:** The primary font MUST be 'Inter'.
- **Layout:** The main content area MUST have a maximum width of 860px and be centered.
- **Modes:** A light/dark mode toggle MUST be available, with light mode as the default.

### III. Specific UI Component Implementation
The user interface components MUST be configured as follows:
- **Navbar:** The title "Physical AI & Humanoid Robotics – Hands-On" MUST be on the left (no logo), a search bar in the center, and a link to the GitHub repository as an icon on the right.
- **Sidebar:** The sidebar MUST be positioned on the left, feature collapsible categories (`type: 'category'`), and an auto-generated table of contents.
- **Footer:** The footer MUST have three columns (Docs, Community, More) and include the copyright "Copyright © 2025 Panaversity".

### IV. Hands-On Content and Structure
Content MUST be hands-on, practical, and structured for learning:
- **Style:** Use short paragraphs, numbered steps, bullet lists, and runnable code examples.
- **Core Topics:** MUST cover simulation/control topics including ROS 2, rclpy, URDF, Gazebo, Unity, NVIDIA Isaac Sim, VSLAM, Nav2, Whisper, and LLM planning.
- **Weekly Structure:** Content MUST be organized into the specified 13-week structure, from foundations to conversational AI.
- **Learning Outcomes:** The project must facilitate stated learning outcomes, including physical AI concepts, ROS 2 mastery, and humanoid design.
- **Assessments:** Include assessments such as creating a ROS package, a Gazebo simulation, an Isaac pipeline, and a capstone humanoid project.

### V. Code Block and Admonition Standards
Code blocks and admonitions MUST follow a consistent style:
- **Code Blocks:** Use the Prism 'github' theme for light mode and 'dracula' for dark mode. All code blocks MUST include line highlighting, a copy button, and language tags.
- **Admonitions:** Use `tip`, `note`, `warning`, and `danger` admonitions appropriately, with 2-3 admonitions per chapter.

### VI. Defined Hardware & Cost Specifications
The project documentation MUST include the following hardware and cost specifications in clear, tabular format. Pricing information is for reference and MUST be presented as provided.
- **Digital Twin:** RTX 4070 Ti, Intel Core i7, 64GB RAM, Ubuntu 22.04.
- **Edge Kit:** Jetson Orin Nano ($249), RealSense D435i ($349), ReSpeaker Mic Array ($69), for a total of approximately $700.
- **Robot Labs:** Unitree Go2, Hiwonder Humanoid, G1 Premium Humanoid.
- **Cloud:** AWS g5.2xlarge ($1.50/hr), estimated quarterly total of $205.

## Governance

This constitution is the authoritative source of truth for all development. Any proposed change that violates these principles requires a formal amendment to this document.
- **Amendment Procedure:** Amendments require a pull request, review, and approval from the project lead. The rationale and impact of the change must be documented.
- **Versioning:** Versioning follows Semantic Versioning (MAJOR.MINOR.PATCH).
  - **MAJOR:** Backward-incompatible changes (e.g., removing a core principle).
  - **MINOR:** Adding a new principle or significant new requirement.
  - **PATCH:** Clarifications, typo fixes, or non-semantic changes.
- **Compliance:** All contributions will be reviewed for compliance with this constitution.

**Version**: 1.0.0 | **Ratified**: 2025-12-11 | **Last Amended**: 2025-12-11