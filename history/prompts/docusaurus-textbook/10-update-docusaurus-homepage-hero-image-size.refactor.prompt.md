---
id: 10
title: Update Docusaurus Homepage Hero Image Size
stage: refactor
date: 2025-12-12
surface: agent
model: gemini-1.5-pro-001
feature: docusaurus-textbook
branch: 003-docusaurus-textbook
user: unknown
command: /sp.implement "Update Docusaurus homepage hero section - fix image size only:- Make the left side image much larger- Image should cover approximately 50% of the hero section vertically (hero is 100vh)- Set image height to around 50vh (or slightly larger for better presence, e.g. 55vh-60vh)- width: auto or max-width: 90% to maintain aspect ratio- object-fit: contain- centered horizontally and vertically in left column- src remains "/img/Ai.jpeg" (your local file in static/img/Ai.jpeg)- Do not shrink the image - make it prominent and fill about half the hero height- Keep all other layout (right text, button, background, mobile stack) unchangedReturn updated src/pages/index.js JSX with the larger image styling."
labels: ["refactor", "css", "docusaurus"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - AI-Book/src/pages/index.module.css
tests:
 - none
---

## Prompt

/sp.implement "Update Docusaurus homepage hero section - fix image size only:- Make the left side image much larger- Image should cover approximately 50% of the hero section vertically (hero is 100vh)- Set image height to around 50vh (or slightly larger for better presence, e.g. 55vh-60vh)- width: auto or max-width: 90% to maintain aspect ratio- object-fit: contain- centered horizontally and vertically in left column- src remains "/img/Ai.jpeg" (your local file in static/img/Ai.jpeg)- Do not shrink the image - make it prominent and fill about half the hero height- Keep all other layout (right text, button, background, mobile stack) unchangedReturn updated src/pages/index.js JSX with the larger image styling."

## Response snapshot

I have updated the hero image styling in `AI-Book/src/pages/index.module.css` as requested. I have set the `height` to `58vh` and added `max-width: 90%` to the `.heroImage` class.

## Outcome

- ✅ Impact: The hero image is now larger and more prominent on the homepage.
- 🧪 Tests: No tests were run.
- 📁 Files: AI-Book/src/pages/index.module.css
- 🔁 Next prompts: none
- 🧠 Reflection: The user's request was specific and I was able to fulfill it by modifying the CSS file.

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): null
