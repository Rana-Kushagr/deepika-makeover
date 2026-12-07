# Deepika Makeover — Project Guardrails & Standards

This repository follows the **Product Quality Constitution** and **Pre-Launch Security & Compliance Playbook**:

1. **No AI-template / vibe-coded UI**: Maintain the editorial light-luxury system defined in `src/styles/tokens.css`. Do not introduce neon gradients, glassmorphic cards everywhere, emoji icons, or repetitive 3-column card grids.
2. **No fabricated claims**: Never invent testimonials, client counts, star ratings, fake phone numbers, or fake social handles. Keep all studio contact settings centralized in `src/config/studio.ts`.
3. **Honest interactions**: Never claim a booking or form submission reached a server unless a real backend API confirmed it.
4. **Accessibility (WCAG 2.2 AA)**: Semantic HTML landmarks, logical heading hierarchy (`h1 -> h2 -> h3`), explicit `<label>` bindings, visible `:focus-visible` outlines, `>= 4.5:1` text contrast, descriptive `alt` text, and `prefers-reduced-motion` support.
5. **Security & Privacy**: Never hardcode secrets or tokens in client code or `VITE_` env vars. Validate external URLs (`https:` / `http:` / `tel:` / `mailto:`) before rendering links. Do not fire analytics or tracking scripts without explicit opt-in consent.
6. **Verification**: Run `npm run lint`, `npm run typecheck`, `npm run test`, and `npm run build` before finishing changes, and inspect rendered mobile and desktop viewports.
