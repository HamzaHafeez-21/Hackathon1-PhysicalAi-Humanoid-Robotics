# Data Model: Docusaurus Textbook

This document outlines the content structure for the Physical AI & Humanoid Robotics Textbook. As a static Docusaurus site, the data model is primarily concerned with the organization and schema of the markdown files and sidebar configuration.

## Key Entities

### 1. **Sidebar (`sidebars.js`)**
This is the primary navigational entity, defining the hierarchical structure of the textbook.

- **`tutorialSidebar`**: The main object exported from `sidebars.js`.
  - **Type**: `Array`
  - **Content**: A collection of `Category` and `Doc` items.

### 2. **Category**
A collapsible section in the sidebar representing a chapter.

- **Type**: `Object`
- **Properties**:
  - `type`: 'category'
  - `label`: `String` (e.g., "Chapter 1: ROS 2 Fundamentals")
  - `items`: `Array` of `Doc` items.

### 3. **Doc**
A direct link to a content page (markdown file).

- **Type**: `String` (representing the file path, e.g., `chapter-1/ros2-fundamentals`)

## Content File Schema (`*.md`)

Each markdown file represents a page of content and follows this structure:

### Frontmatter
A YAML block at the top of each file.
- `id`: `String` (The unique identifier for the document)
- `title`: `String` (The main title of the page)
- `sidebar_position`: `Number` (The order of the page within its category)

### Content
The body of the markdown file, which can include:
- Headings (`#`, `##`, etc.)
- Paragraphs
- Numbered and bulleted lists
- Code blocks (with language specifiers)
- Admonitions (`:::tip`, `:::note`, `:::warning`, `:::danger`)
- Tables
- Mermaid diagrams (```mermaid ... ```)

## Example Structure (`sidebars.js`)

```javascript
module.exports = {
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
    // ... other chapters
  ],
};
```
