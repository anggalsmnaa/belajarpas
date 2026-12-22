# DESIGN.md: BelajarPas (Kuis Gaya Belajar & Landing Page)

## Design Read
Reading this as: Editorial landing page and interactive 8-question quiz for Indonesian high school and university students (siswa SMA & mahasiswa), in a warm study-notebook editorial style, dial ENERGY 2 / RHYTHM 2 / MOTION 1.

## Dials & Why
- **ENERGY 2 (Balanced):** Crisp editorial serif headings paired with clear, grounded sans-serif controls and a live sample question preview in the hero so students immediately understand what they will do.
- **RHYTHM 2 (Consistent with intentional breaks):** Landing sections shift from an asymmetric 2-column hero to a 2-column problem split, a subtle warm-tinted horizontal profile breakdown, and a numbered 4-step workflow, rather than repeating uniform card grids.
- **MOTION 1 (Calm):** Tactile border/background hover states, active press feedback, and accessible focus rings only; no scroll-jacking, parallax, or endless loops, wrapped cleanly for `prefers-reduced-motion`.

## Palette & Contrast Verification (R-25, R-29)
Palette stays strictly within 2 core colors (`Deep Ink Navy` + `Warm Paper`) plus 1 deliberate accent (`Terracotta`), alongside neutral ink/border tones and semantic validation colors. All ratios checked via `contrast-check.py`:

### Light Mode (Default: Warm Study Paper)
- Canvas ground (`--bg-canvas`): `#FAF7F2`
- Card/surface (`--bg-surface`): `#FFFFFF`
- Subtle section band (`--bg-subtle`): `#F1ECE3`
- Primary ink (`--text-primary`): `#18181B` (16.58:1 on `#FAF7F2`, 15.06:1 on `#F1ECE3` PASS)
- Secondary ink (`--text-secondary`): `#4A4742` (8.65:1 on `#FAF7F2`, 7.86:1 on `#F1ECE3` PASS)
- Core Navy (`--brand-navy`): `#1E3A5F` (10.76:1 on `#FAF7F2`, 11.50:1 on `#FFFFFF` PASS) -> Structure anchors, step indices, active radio ring
- Deliberate Accent (`--accent`): `#B43D12` (5.81:1 with `#FFFFFF` button ink, 5.43:1 on `#FAF7F2` PASS) -> Primary CTA, quiz progress bar fill, active highlight
- Control border (`--border-control`): `#6F6A61` (5.37:1 on `#FFFFFF` PASS >= 3:1)
- Hairline divider (`--border-subtle`): `#DFD8CC`
- Semantic Error (`--error-ink` / `--error-bg`): `#B42318` on `#FEF3F2` (6.05:1 PASS) and `#FFFFFF` (6.57:1 PASS)
- Semantic Valid (`--valid-ink`): `#1F5E34` on `#FFFFFF` (7.75:1 PASS) and `#FAF7F2` (7.25:1 PASS)

### Dark Mode (Evening Study Desk, toggleable via header control)
- Canvas ground (`--bg-canvas`): `#141311`
- Card/surface (`--bg-surface`): `#1E1C19`
- Subtle section band (`--bg-subtle`): `#282521`
- Primary ink (`--text-primary`): `#F5F2EB` (16.61:1 on `#141311` PASS)
- Secondary ink (`--text-secondary`): `#C4BDB2` (9.12:1 on `#1E1C19` PASS)
- Core Light Navy (`--brand-navy`): `#93B4DB`
- Deliberate Accent (`--accent`): `#EA7D53` (6.68:1 with `#141311` button ink, 6.12:1 on `#1E1C19` PASS)
- Control border (`--border-control`): `#8A8277` (4.48:1 on `#1E1C19` PASS >= 3:1)
- Hairline divider (`--border-subtle`): `#37332D`
- Semantic Error (`--error-ink`): `#F88E86` (7.45:1 on `#1E1C19` PASS)

## Typography (R-06)
- **Headings (`Lora` serif):** Chosen for an approachable, editorial study-book feel suited to Indonesian academic reading without looking like a generic tech template.
- **UI & Body (`Plus Jakarta Sans`):** Clear Indonesian readability, crisp form labels, and `tabular-nums` for quiz progress counters (`01 / 08`).
- Fluid `clamp()` sizes in `rem` (max <= 2.5x min) with `text-wrap: balance` on headings and `text-wrap: pretty` on body paragraphs.

## Identity Motif & One-Line Purpose Reasons (R-31)
- **Index card framing & step counters (`01 / 08`):** Gives the quiz and hero sample card a tangible study-card structure instead of floating SaaS shadows.
- **No shadows on flat cards (R-12):** Surface separation uses warm paper vs white contrast and crisp `1px` borders; only the interactive hero preview card carries a subtle grounded border-offset feel.
- **No decorative emoji or generic icon grids (R-04):** Meaning comes from direct Indonesian copy, numbered steps, and native radio controls styled with `accent-color` and clear borders.
- **Radius scale (R-11):** `8px` for inputs/option rows, `12px` for cards, `6px` for primary action buttons — consistent rectangular editorial geometry rather than uniform pills.
