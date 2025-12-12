---
id: 8
title: Refine Docusaurus Homepage Hero Section
stage: refactor
date: 2025-12-12
surface: agent
model: gemini-1.5-pro-001
feature: docusaurus-textbook
branch: main
user: user
command: /sp.implement "Update Docusaurus homepage hero section:- Hero background: light black (#1a1a1a or dark gray)- All text color: white- Full height hero (min-height: 100vh) so footer appears after scrolling- Flex row layout (align-items: center, justify-content: space-between)- Desktop: left image 50% width, right text 50% width- Mobile: image top full width, text below- Left side: large image vertically ~50% of hero height - src: "/img/Ai.jpeg" (place your local file C:\Users\Usama Mumtaz\Desktop\Ai.jpeg into static/img/Ai.jpeg) - max-height: 55vh, max-width: 90%, object-fit: contain, centered both horizontally and vertically- Right side: heading, tagline, button vertically ~70% of right column height, centered - h1: Physical AI & Humanoid Robotics (large font) - tagline: From Digital Intelligence to Embodied Intelligence (good size) - Button: "Start Learning" → /docs/intro - Background: white - Text color: black (for good contrast on white bg) - Large, rounded, bold, prominent- Hero contains only image left + text right, nothing elseReturn complete src/pages/index.js JSX with styles."
labels: ["refactor", "docusaurus", "homepage", "css", "jsx", "styling"]
links:
  spec: "specs/003-docusaurus-textbook/spec.md"
  ticket: null
  adr: null
  pr: null
files:
  - AI-Book/src/pages/index.module.css
  - AI-Book/src/pages/index.tsx
tests:
  null
---

## Prompt

Update Docusaurus homepage hero section:- Hero background: light black (#1a1a1a or dark gray)- All text color: white- Full height hero (min-height: 100vh) so footer appears after scrolling- Flex row layout (align-items: center, justify-content: space-between)- Desktop: left image 50% width, right text 50% width- Mobile: image top full width, text below- Left side: large image vertically ~50% of hero height  - src: "/img/Ai.jpeg" (place your local file C:\Users\Usama Mumtaz\Desktop\Ai.jpeg into static/img/Ai.jpeg)  - max-height: 55vh, max-width: 90%, object-fit: contain, centered both horizontally and vertically- Right side: heading, tagline, button vertically ~70% of right column height, centered  - h1: Physical AI & Humanoid Robotics (large font)  - tagline: From Digital Intelligence to Embodied Intelligence (good size)  - Button: "Start Learning" → /docs/intro    - Background: white    - Text color: black (for good contrast on white bg)    - Large, rounded, bold, prominent- Hero contains only image left + text right, nothing elseReturn complete src/pages/index.js JSX with styles.

## Response snapshot

I have completed the user's request.

1.  I verified the image `AI-Book/static/img/Ai.jpeg` exists.
2.  I updated the CSS in `AI-Book/src/pages/index.module.css` for the new hero section layout and styling.
3.  I updated the JSX in `AI-Book/src/pages/index.tsx` to use the new button style.

## Outcome

- ✅ Impact: The Docusaurus homepage hero section was refined with more specific styling details.
- 🧪 Tests: No tests were run.
- 📁 Files: 2 files were modified.
- 🔁 Next prompts: null
- 🧠 Reflection: Continuing to manually create PHR files as the script is not available.

## Evaluation notes (flywheel)

- Failure modes observed: "Script not found"
- Graders run and results (PASS/FAIL): null
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): null
