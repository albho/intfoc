# IntFoc — Interval Focus Pomodoro Timer

A browser-based [Pomodoro](https://www.pomodorotechnique.com/) timer built with React and TypeScript, with a focus on accurate tracking, flexible settings, and a clean, accessible user experience.

> See it live at [intfoc.ca](https://intfoc.ca)

![IntFoc UI — fully responsive on mobile / laptop](./screenshots/intfoc_presentation.png)

## Core Features

- Configurable focus, short break, and long break durations
- Configurable intervals per cycle
- Toggle auto-continue between phases
- Skip and reset phase controls
- Cycle and phase progress tracking and display
- Session summary (elapsed time, phase history)
- History and settings persistence via localStorage
- Configurable notification via Web Audio API
- Start / pause spacebar shortcut
- System / light / dark mode
- Fullscreen mode

## Getting Started

1. Configure settings in the settings panel
2. Start/pause via UI or spacebar
3. Monitor current phase and cycle position
4. Review accumulated session data

## Under the hood

### Tech Stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/) + (Framer) [Motion](https://motion.dev/)

### Deployment

- Hosted on [Cloudflare](https://www.cloudflare.com/) (Pages + CDN)

### Architecture

- Reducer-based state machine manages timer lifecycle and phase transitions
- Time tracking derived from `Date.now()` to prevent `setInterval` drift
- Explicit modeling of:
  - current phase
  - historical phases
  - future phases (cycle prediction + handling live configuration updates)
- Settings updates are:
  - applied immediately when safe
  - deferred to cycle boundaries otherwise
- Separation of concerns between:
  - global timer state logic (context + reducer)
  - presentation components
  - utility functions

### Design Considerations

- Local-first (no backend, no network dependency)
- Deterministic state transitions (predictable timer behavior)
- Thoughtful, minimal UI to reduce cognitive overhead
- Accessible controls (keyboard support, ARIA attributes)

## Credits

- [Pomodoro Technique](https://www.pomodorotechnique.com/) by [Francesco Cirillo](https://www.francescocirillo.com/)
- ASCII Art in footer generated from [https://patorjk.com/](https://patorjk.com/software/taag/)
