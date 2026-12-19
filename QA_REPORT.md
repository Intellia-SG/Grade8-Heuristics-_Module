# QA report — Heuristics-only revision

## Passed
- 10 practice worlds and 100 unique questions.
- Every question has exactly four distinct choices, a matching answer, a hint and worked explanation.
- 15 narration manifest entries validated; validation made no API calls.
- The learning journey, story, lab, practice labels and reflection are focused on mathematical heuristics.
- Eight story illustration assets are present.
- Vercel configuration and Vite entry-point files are included.

## Not verified in this environment
- `npm install` timed out while retrieving dependencies, so `vite build` could not be completed here.
- No ElevenLabs MP3 clips are bundled. Generate a three-clip preview locally before generating the remaining narration.

Run `npm install`, `npm run qa:content`, `npm run qa:audio`, and `npm run build` on the deployment machine before pushing to Vercel.
