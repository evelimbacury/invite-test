# PROJECT CONTEXT — ISABELLA 15 ANOS (CONVITE INTERATIVO)

## 1. Overview
- **Project Name**: Isabella 15 Anos • O Baile Real & Aero
- **Description**: High-craft interactive digital invitation web application with RSVP, gift registry, event countdown, location guide (Buffet Excelência, Manaus), and dress code details.
- **Target Audience**: Guests, family, and friends invited to the 15th birthday celebration.
- **Status**: Active Development.

## 2. Tech Stack
- **Build Tool / Bundler**: Vite 8.3.6
- **Language**: TypeScript 7.0.2 (`tsc --noEmit`)
- **Styling**: Modern Vanilla CSS with fluid design (`style.css`), typography via Google Fonts (Cinzel, Cormorant Garamond, Plus Jakarta Sans).
- **Hosting / Deploy**: Netlify (configured via `netlify.toml`).

## 3. Directory Structure
```text
isabella-15-anos/
├── dist/                # Production build artifacts
├── public/              # Static assets (favicons, images, audio)
├── src/
│   ├── main.ts          # Application logic, state, dynamic UI rendering, RSVP handling
│   └── style.css        # Core design tokens, fluid typography, animations, responsive rules
├── index.html           # Single page entry with social meta tags and font preconnects
├── netlify.toml         # Netlify build and routing configuration
├── package.json         # Scripts and devDependencies
└── tsconfig.json        # TypeScript compiler options
```

## 4. Development & Execution
- **Install dependencies**: `npm install`
- **Start dev server**: `npm run dev` (starts local Vite server, typically on port 5173)
- **Production build**: `npm run build` (`tsc && vite build`)
- **Preview build**: `npm run preview`

## 5. Architectural & Design Conventions
- **Visual Identity**: "Baile Real & Aero" aesthetic — delicate glassmorphism, gold/floral accents, balanced serif display headings (Cinzel, Cormorant Garamond) paired with clean sans-serif UI (Plus Jakarta Sans).
- **Anti-Generic Directive**: Avoid generic AI purplish gradients or standard templates. Preserve the custom celebratory and whimsical atmosphere.
- **Responsive Standard**: Tested for mobile devices (360px - 480px) as the primary user target (guests opening links on smartphones via WhatsApp).

## 6. Security & Sensitive Files
- Client-side static application. No sensitive database credentials or secret keys in client bundle.
- Netlify form submissions / webhook integrations should keep any sensitive endpoint tokens in Netlify environment variables if added.
