---
id: 6
title: Update Docusaurus Homepage
stage: refactor
date: 2025-12-12
surface: agent
model: gemini-1.5-pro-001
feature: docusaurus-textbook
branch: main
user: user
command: /sp.implement "Update the Docusaurus homepage:1. Remove the three default feature cards.2. Add a new two-column hero section: - Left side: H1 'Physical AI & Humanoid Robotics', tagline 'From Digital Intelligence to Embodied Intelligence', and a primary large button 'Start Learning'. - Right side: Responsive image (/img/Ai.jpeg), max-width 480px, vertically centered.3. Layout Rules: - Use flex, align-items: center, justify-content: space-between. - Two equal columns on desktop; stacked layout on mobile. - Clean spacing, no extra cards or icons.Return only the final JSX for the homepage hero section."
labels: ["refactor", "docusaurus", "homepage"]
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

Update the Docusaurus homepage:1. Remove the three default feature cards.2. Add a new two-column hero section:   - Left side: H1 'Physical AI & Humanoid Robotics', tagline 'From Digital Intelligence to Embodied Intelligence', and a primary large button 'Start Learning'.   - Right side: Responsive image (/img/Ai.jpeg), max-width 480px, vertically centered.3. Layout Rules:   - Use flex, align-items: center, justify-content: space-between.   - Two equal columns on desktop; stacked layout on mobile.   - Clean spacing, no extra cards or icons.Return only the final JSX for the homepage hero section.

## Response snapshot

I have completed the user's request.

1.  I created a placeholder image at `AI-Book/static/img/Ai.jpeg`.
2.  I updated the CSS in `AI-Book/src/pages/index.module.css` for the new hero section.
3.  I updated the JSX in `AI-Book/src/pages/index.tsx` to include the new hero section and remove the old components.

## Outcome

- ✅ Impact: The Docusaurus homepage was updated with a new hero section.
- 🧪 Tests: No tests were run.
- 📁 Files: 3 files were modified.
- 🔁 Next prompts: null
- 🧠 Reflection: The `create-phr.ps1` script was not found. I had to create the PHR file manually.

## Evaluation notes (flywheel)

- Failure modes observed: "Script not found"
- Graders run and results (PASS/FAIL): null
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): null
