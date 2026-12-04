# WORKSPACE RULES — ISABELLA 15 ANOS

## 1. PROJECT SCOPE & CONTEXT
- This is a high-craft, mobile-first interactive invitation application built with Vite and TypeScript.
- Before modifying UI or logic, review `PROJECT.md` and `src/style.css`.

## 2. CODE & VALIDATION RULES
- **Type Checking**: Always verify changes by running `npm run build` (which executes `tsc && vite build`).
- **No Heavy Framework Additions**: Maintain the lightweight, high-performance vanilla TS + Vite architecture unless explicitly requested by the user.
- **Mobile First**: More than 90% of guests access this via WhatsApp on mobile devices. Prioritize 360px–480px viewports.
- **Visual Verification**: Use the Antigravity browser subagent or `/browser` command to visually inspect animations, modal dialogs, and gift list interactions.
