# Project memory

## Product intent & audience

- **CampusConnect** — Smart Campus Lost & Found web app for college students.
- Centralized reporting of lost/found belongings, rule-based item matching, and a claim/recovery workflow.
- Built as a live demo for a college competition; must be functional end-to-end, not decorative.

## Brand personality & voice

- Professional startup product tone, not a basic college project.
- Trustworthy, clear, helpful; emphasizes transparency (match scores are suggestions, not proof of ownership).

## Visual design & UX direction

- Palette: navy blue, white, vibrant blue.
- Clean dashboard layout with attractive stat cards, subtle shadows, rounded corners, modern typography.
- Lucide React icons for navigation and UI.
- Responsive: desktop top nav, mobile bottom nav.
- Reusable SPA components across four sections: Dashboard, Report Item, Browse Items, Smart Matches.
- Toasts/inline validation for form feedback; status badges on item cards.
- Aesthetic should feel premium, not cookie-cutter (per global prompt).

## Decisions, constraints & rationale

- Stack: React + TypeScript + Vite, Tailwind CSS, Lucide React only — no extra UI/icon/theme packages.
- Path alias `@/` → `src/` for imports; avoid deep relative paths.
- Persistence via LocalStorage only — no backend, database, or external/paid APIs.
- Data relationships keyed by unique IDs (reports, claims).
- Matching engine is rule-based in JS: name similarity, category, location overlap, date proximity, description keywords → 0–100 score with per-signal reasons.
- Claims never auto-approve; workflow: Pending → Approved/Rejected → Recovered; Recovered flips both found and lost report statuses.
- One reusable report form serves both Lost and Found via a toggle.
- Sample data seeded (including one pre-made wallet match); "Reset Demo" restores it.
- Avoid unrequested pages/features and placeholder UI; all buttons must function.

## Open questions & assumptions

- Assume single-user/demo context — no auth or multi-account ownership separation.
- Assume claim review is performed in the same browser/profile as reporting (no real notification system).
- Date proximity threshold and per-signal weights for matching are inferred implementation choices, not specified by the user.