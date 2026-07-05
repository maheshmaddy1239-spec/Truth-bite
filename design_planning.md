# Truth Bite — Design Planning
## Brand DNA
- Metaphor: Torn label revealing red ink underneath. Slash motif evolves through the scroll.
- Materials: Aged cream paper, black ink, red rubber stamp, kraft manila.
- Palette: ink #0F0D0B, paper #F2ECDF, manila #C4B896, stamp #D93A26.
- Fonts: Fraunces (display, editorial), Space Grotesk (sans), JetBrains Mono (data).
- Motion character: MECHANICAL - sharp, decisive. cubic-bezier(0.87, 0, 0.13, 1), 400-700ms.
- Unexpected pairing: Newspaper investigative journalism × Silicon Valley dashboards.

## Pages Built
1. Home (/) — Hero, Manifesto, Live Investigation, AI Process, Featured Exposé, Recent Investigations, Testimonials, CTA
2. Search (/search) — Filtered product database
3. Product Detail (/product/:slug) — Full forensic report per product
4. Investigations (/investigations) — Editorial exposés
5. Compare (/compare) — Side-by-side product analysis
6. How It Works (/how-it-works) — Methodology + safeguards
7. About (/about) — Mission, values, team, contact

## Custom Components
- LabelTearReveal (HeroEntrance) — cinematic 5s label-tear entrance
- StampBadge — rubber stamp verdicts (MISLEADING/FLAGGED/CAUTION/REJECTED)
- HarmScoreMeter — circular SVG arc with animated stroke
- IngredientCard — per-ingredient forensic card with risk rating
- ClaimVsReality — split panel with animated redaction bars

## Library Components Used
- BlurText, TextGenerateEffect, CountUp, FlipWords, AnimatedTestimonials, FocusCards, CompareSlider, MovingBorderButton

## Motif Evolution
Hairline slash (hero) → diagonal counterweight (manifesto) → torn edge (live-investigation) → notched card corners (ai-process) → rubber stamp (exposé) → slash divider (investigations grid) → gradient bleed (CTA).
