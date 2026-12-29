# Design Direction: Safriadi Kadir Portfolio

- **Identity**: Personal engineering dossier for Safriadi Kadir, Electrical, Instrument and Control specialist at Suppa Wartsila Diesel Power Plant (62,2 MW), Pinrang, South Sulawesi.
- **Audience**: Power-generation engineering leads, plant operations managers, EPC recruiters, and technical collaborators.
- **Visual Language**: Swiss-industrial editorial nameplate. High-contrast alternating carbon-black and paper-white sections anchored by signal industrial orange.
- **Dial**: ENERGY 3 / RHYTHM 3 / MOTION 2

## Color System (R-01, R-25, R-29)
- Core neutrals: Carbon Black `#0B0B0C`, Charcoal `#151518`, Paper White `#FFFFFF`, Warm Stone `#F4F3EE`.
- Deliberate accent (1 color, two contrast-calibrated stops):
  - Signal Orange `#FF6B1A` on dark surfaces (`7.3:1` contrast with `#0B0B0C` ink on orange buttons and orange accents on black).
  - Burnt Industrial Orange `#C2410C` on light surfaces (`5.18:1` contrast on `#FFFFFF`, passing WCAG AA for normal body text).
- No gradients, no glow backgrounds, no neon washes.

## Typography (R-06)
- Display headings: `Bricolage Grotesque` (600-800) for strong editorial personality outside the AI default font roster.
- Body copy: `IBM Plex Sans` (400-600) for clear, durable technical readability.
- Technical codes only: `IBM Plex Mono` (12px-13px) reserved strictly for certificate registration numbers, years, and plant rating (`62,2 MW`), never as large terminal headings.

## Identity Motif & Rhythm (R-05, R-11, R-14, R-19, R-31)
- Motif: Industrial equipment nameplate registration ticks (2px corner brackets in signal orange) and numbered index markers (`01` to `05`).
- Radius discipline: Sharp `2px` architectural corners on plates, containers, and buttons; `0px` hairline ledger dividers; never uniform pill shapes across controls.
- Section variation (RHYTHM 3):
  1. Hero: Asymmetric 60/40 dark editorial split with approved formal studio portrait and factual spec strip.
  2. Experience: Sticky left rail + interactive chronological ledger on warm paper white.
  3. Certifications: Dark band with asymmetric 1-featured + 2-stacked nameplate composition and inspection dialog.
  4. Trainings: White interactive filterable & searchable 14-item technical index with empty state handling.
  5. Education & Organizations: Asymmetric 7/5 contrast split (light academic record + inverted charcoal organizational record).
  6. Contact: High-contrast black-and-orange contact composer with real validation, copy helpers, and mailto delivery.
- Motion (MOTION 2): Subtle IntersectionObserver section reveal (respecting `prefers-reduced-motion`) and crisp 180ms interactive state transitions; zero endless pulses or floating loops.
