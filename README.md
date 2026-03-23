# Smart Attendance Predictor

A production-ready, local-first attendance assistant that helps students predict risk before skipping classes.

## Highlights

- Real-time attendance percentage and risk status.
- Safe bunk calculator based on a 75% threshold.
- Recovery calculator: minimum classes needed to get back to 75%.
- Interactive bunk simulator with instant projection updates.
- Context-aware smart suggestion engine (AI-style guidance).
- Fully local logic, no backend, no APIs.

## Tech Stack

- React (Vite)
- Tailwind CSS (via `@tailwindcss/vite`)

## Core Formulas

- Attendance %: `(attended / total) * 100`
- Safe bunks: largest `X` where `(attended / (total + X)) * 100 >= 75`
- Recovery classes: smallest `X` where `((attended + X) / (total + X)) * 100 >= 75`
- Simulator projection:
	`new_attendance = (attended + attend_sim) / (total + attend_sim + skip_sim)`

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Start dev server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Lint:

```bash
npm run lint
```

## Notes

- Input safety is enforced:
	- Negative values are clamped to zero.
	- `attended` is capped to `total`.
	- `total = 0` is handled gracefully.
- App works offline after build because all logic is client-side.
