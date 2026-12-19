# Grade 8 — Heuristics: Mathematical Reasoning

An interactive React + Vite learning module focused **only on mathematical heuristics**: practical strategies learners can choose, test and adapt when solving unfamiliar problems. The module uses the supplied reference project's dark violet, gold and cyan visual system, rounded cards, Fredoka/Nunito typography, progress tracking and five-phase learner journey.

## Learning journey

- **Wonder:** what a heuristic is, why strategies help, and how to choose one.
- **Story:** an eight-scene narrative follows Nova as she explores diagrams, patterns, working backwards, trial-and-improve, systematic listing and estimation.
- **Heuristics Lab:** five interactive stations for drawing a labelled diagram, making a pattern table, working backwards, guessing/checking/improving, and eliminating possibilities.
- **Practice Worlds:** 10 themed worlds with 10 questions each (100 total), four choices, hints and worked explanations.
- **Reflect:** XP, stars, completed worlds and a reflection on choosing a useful heuristic.

## Heuristics covered

1. Understand the goal and identify useful information.
2. Draw a diagram or visual model.
3. Look for a pattern.
4. Make a table.
5. Work backwards.
6. Guess, check and improve.
7. Solve a simpler related problem.
8. Make an organised list or tree diagram.
9. Eliminate possibilities using clues.
10. Estimate and verify reasonableness.

The module is dedicated to selecting and applying heuristics. Mathematical examples are used only to practise the strategies.

## Run locally

Requires Node.js 18 or later.

```bash
npm install
npm run qa:content
npm run qa:audio
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

Vite writes the production site to `dist/`.

## Optional ElevenLabs narration

Narration text is included in `scripts/elevenlabs_manifest.json`. No MP3 files are bundled, so the module falls back to browser speech until clips are generated. Audio generation is never run during website startup.

1. Copy `.env.example` to `.env.local`.
2. Add your ElevenLabs API key and voice ID to `.env.local`. Never commit `.env.local`.
3. Preview only the first three clips:

```bash
npm run audio:preview
```

4. If the voice is approved, generate missing clips:

```bash
npm run audio:generate
```

Existing MP3 files are skipped. To intentionally regenerate manifest clips:

```bash
npm run audio:force
```

The generator stops on quota, authentication or rate-limit errors and does not retry automatically. Check the estimated character count before generation.

## Vercel deployment

- Framework preset: **Vite**
- Root directory: repository root (`./`)
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

No ElevenLabs secret is required to build or deploy the frontend. Keep API credentials local and generate MP3 files before deploying if you want the site to use generated narration clips.
