---
id: 7
title: Update Docusaurus Homepage Hero Section
stage: refactor
date: 2025-12-12
surface: agent
model: gemini-1.5-pro-001
feature: docusaurus-textbook
branch: main
user: user
command: /sp.implement "Update Docusaurus homepage hero section:- Hero background: light black (#1a1a1a or dark gray)- All text color: white- Full height hero (min-height: 100vh) so hero covers the entire initial screen- Footer visible only after scrolling down- Flex row layout (align-items: center, justify-content: space-between)- Desktop: image left (50%), text right (50%)- Mobile: image top, text below- Left: responsive image centered both horizontally and vertically (not stretched full height, natural size with max-width/max-height 80%) src: "/img/Ai.jpeg" (place your local file C:\Users\Usama Mumtaz\Desktop\Ai.jpeg into static/img/Ai.jpeg)- Right: heading, tagline, button vertically and horizontally centered in its column - h1: Physical AI & Humanoid Robotics - tagline: From Digital Intelligence to Embodied Intelligence - large primary button Start Learning → /docs/intro- Remove all default feature cards and extra content- Hero contains only image left + text right, nothing elseReturn complete src/pages/index.js JSX with styles."
labels: ["refactor", "docusaurus", "homepage", "css", "jsx"]
links:
  spec: "specs/003-docusaurus-textbook/spec.md"
  ticket: null
  adr: null
  pr: null
files:
  - AI-Book/static/img/Ai.jpeg
  - AI-Book/src/pages/index.module.css
  - AI-Book/src/pages/index.tsx
tests:
  null
---

## Prompt

Update Docusaurus homepage hero section:- Hero background: light black (#1a1a1a or dark gray)- All text color: white- Full height hero (min-height: 100vh) so hero covers the entire initial screen- Footer visible only after scrolling down- Flex row layout (align-items: center, justify-content: space-between)- Desktop: image left (50%), text right (50%)- Mobile: image top, text below- Left: responsive image centered both horizontally and vertically (not stretched full height, natural size with max-width/max-height 80%)  src: "/img/Ai.jpeg" (place your local file C:\Users\Usama Mumtaz\Desktop\Ai.jpeg into static/img/Ai.jpeg)- Right: heading, tagline, button vertically and horizontally centered in its column  - h1: Physical AI & Humanoid Robotics  - tagline: From Digital Intelligence to Embodied Intelligence  - large primary button Start Learning → /docs/intro- Remove all default feature cards and extra content- Hero contains only image left + text right, nothing elseReturn complete src/pages/index.js JSX with styles.

## Response snapshot

I have completed the user's request.

1.  I copied the user's local image to `AI-Book/static/img/Ai.jpeg`.
2.  I updated the CSS in `AI-Book/src/pages/index.module.css` for the new hero section layout and styling.
3.  I updated the JSX in `AI-Book/src/pages/index.tsx` to reflect the new structure.

## Outcome

- ✅ Impact: The Docusaurus homepage hero section was updated with new styling and layout.
- 🧪 Tests: No tests were run.
- 📁 Files: 3 files were modified.
- 🔁 Next prompts: null
- 🧠 Reflection: The `create-phr.ps1` script was not found. I had to create the PHR file manually.

## Evaluation notes (flywheel)

- Failure modes observed: "Script not found"
- Graders run and results (PASS/FAIL): null
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): null
