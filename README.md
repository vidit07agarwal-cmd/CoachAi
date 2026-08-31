# CoachAI — Frontend

A production-grade, frontend-only React application for an AI-powered interview coaching platform. Built with React 19 + Vite, CSS Modules, and Framer Motion.

This project is being migrated from a Replit AI prototype into a clean, scalable, professionally organized codebase, built in phases.

## Tech Stack

- React 19 + Vite
- React Router DOM v7
- CSS Modules + CSS Variables (no UI framework)
- Framer Motion (animations)
- React Icons
- Recharts (charts)
- Axios (pre-wired for future backend, unused for now)

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`.

```bash
npm run build     # production build
npm run preview   # preview the production build locally
```

## Architecture

```
src/
├── api/            # Axios instance — pre-configured for future backend swap
├── assets/         # images, icons, fonts
├── components/     # reusable UI building blocks, grouped by domain
├── context/        # React Context providers (Theme, Sidebar, ...)
├── hooks/          # reusable custom hooks
├── pages/          # route-level page components
├── services/       # browser API wrappers (camera, mic, recording, transcript, storage)
│                    # designed so a real backend/AI service can be swapped in later
├── styles/         # global reset, CSS variables, base styles
├── utils/          # helpers (localStorage, route constants, formatting)
├── App.jsx         # route definitions, lazy-loaded pages
└── main.jsx        # entry point, providers
```

### Frontend-only, backend-ready

This app currently has **no backend**. All data is either:
- Static dummy JSON (bundled with the app), or
- Persisted to `localStorage` via `src/utils/storage.js`

The `services/` and `api/` layers exist specifically so that when a real backend
(or AI service like Whisper/Deepgram) becomes available, you only need to edit
those files — no component or page needs to change.

## Phases

- [x] **Phase 1** — Project scaffold, folder structure, routing, global styles, Sidebar/Navbar/Layout shell
- [x] **Phase 2** — Landing Page
- [x] **Phase 3** — Login / Register (UI only)
- [x] **Phase 4** — Dashboard
- [x] **Phase 5** — Practice Studio (camera, mic, recording, live transcription)
- [x] **Phase 6** — Question Bank
- [x] **Phase 7** — Sessions
- [x] **Phase 8** — Progress
- [x] **Phase 9** — Settings
- [x] **Phase 10** — Final polish, animations, performance, responsiveness

## What's simulated vs. real

Everything in this app runs entirely in the browser — there is no backend. Most features work for real:

- **Camera, microphone, recording, live transcription** — genuine browser APIs (`getUserMedia`, `MediaRecorder`, `SpeechRecognition`). Nothing is mocked.
- **WPM, filler word count, STAR keyword coverage** — computed for real from the live transcript.
- **Sessions, bookmarks, settings, theme** — persisted for real via `localStorage`.

One thing is intentionally simulated and clearly labeled in code: **Eye Contact / Composure** ("Face Analysis") in the Practice Studio. Real-time face tracking needs a computer-vision model (face-api.js, MediaPipe) or a backend service, which was out of scope for a frontend-only build. See the comment block at the top of `src/hooks/useInterviewTelemetry.js` for exactly what to replace when you're ready to wire up real face tracking.

## Connecting a real backend later

Every place that currently reads/writes `localStorage` or returns static dummy data was deliberately isolated so a backend can be added without touching UI code:

- `src/services/*.js` — swap the internals of `storageService.js` for real API calls (e.g. `POST /sessions`, `GET /questions`) using the pre-configured `src/api/axios.js` instance.
- `src/services/speechService.js` — swap `createBrowserTranscriptProvider` for a real STT provider (Whisper, Deepgram, AssemblyAI, etc.) behind the same `start/stop/onResult` interface.
- `src/components/*/​*Data.js` files (dashboardData, questionBankData, progressData) — replace with data fetched from your API; every consuming component already expects this exact shape.
- Login/Register `handleSubmit` — replace the simulated `setTimeout` + localStorage write with a real auth API call.
