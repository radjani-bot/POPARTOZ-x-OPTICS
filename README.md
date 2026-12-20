# POPARTOZ × OPTICS

Unified **Swiss Brutalist** prompt studio combining the **48-domain POPARTOZ** art/character mutation engine with the **10-section / 82-mode OPTICS** camera, framing, and composition lock engine.

## Prompt Formula

```text
MASTER_STYLE_PREFIX + Scene: [POPARTOZ] + [OPTICS inline | block] + Finisher + [CLI flags]
```

- **`OPTICS: OFF`** — bypasses the OPTICS layer cleanly:
  `MASTER_STYLE_PREFIX + sceneSentence + " " + finisher + cliSuffix`
- **`OPTICS: ON` (`inline`)** — weaves the 6 camera/composition sentences inline:
  `MASTER_STYLE_PREFIX + sceneSentence + " " + opticsText + " " + finisher + cliSuffix`
- **`OPTICS: ON` (`block`)** — inserts a structured `[OPTICS & FRAMING LOCK]` block:
  `MASTER_STYLE_PREFIX + sceneSentence + "\n" + opticsText + "\n" + finisher + cliSuffix`

`resolveFinisherSuffix` supports `AUTO` (selects `ELECTRO` for `electro` domains like `MOD-44`, otherwise `POP`), `ELECTRO`, and `POP`.

## Key Features

- **48-Domain Pop / Street / Electro-Acoustic Archive** with filtering (`ALL 48`, `01–24 CORE`, `25–48 ARCHIVE & ELECTRO`), live search, and instant `MOD-44` jump.
- **Interactive 5-Card Visual Blueprint** (`01 // DOMAIN`, `02 // TORSO`, `03 // MERGE`, `04 // POSE`, `05 // DRIP`) — click any card to reroll that single slot.
- **Persistent Live Composite Viewfinder (`OpticsViewfinder`)** rendered side-by-side with the Output Terminal:
  - Dual-mode SVG engine (**Wireframe** / **2D Flat**) + `RU / EN` localization + `3×3` Rule-of-Thirds grid.
  - `OPTICS: ON / OFF` toggle with brutalist bypass overlay.
  - Clickable active parameter badges that automatically expand and scroll straight to the matching section in the `07 // OPTICS & COMPOSITION MATRIX`.
  - 6 quick camera presets, `LOCK ALL`, `MUTATE ↻`, `INLINE / LOCK BLOCK` switcher, and `COPY OPTICS ONLY`.
- **Collapsible `07 // OPTICS & COMPOSITION MATRIX`** — all 10 sections and 82 visual SVG cards with per-section locks and `ANCHOR SIDE` sub-selector on section `05`.
- **CHAOS // RANDOMIZE ALL + AUTO-COPY** — overrides locks (respecting `OPTICS: OFF` and `LOCK ALL` on OPTICS), assembles the combined prompt synchronously, copies via synchronous `execCommand` + async Clipboard API fallback, and logs the full snapshot.
- **Output Terminal** with `RAW TEXTAREA` and color-coded **`TOKEN X-RAY`** highlighting Object, Anatomy, Action, Legwear, OPTICS (`inline` or labeled `block`), Finisher, and CLI flags.
- **Mutation Log** (up to 12 snapshots) preserving POPARTOZ tokens, CLI flags, `opticsEnabled`, `opticsFormat`, and full `opticsValues` for one-click `LOAD` restore or `COPY`.

## Layout

| Area | Contents |
| --- | --- |
| Header | Metadata bar (`OPTICS: ON/OFF`, `WIREFRAME/2D FLAT`, `RU/EN`, `LIGHT/DARK`), Masthead, 2× `CHAOS` trigger, Mutation Counter |
| Left Column (`5 cols`) | Controls `01`–`05`, `MUTATE SPECIMEN`, collapsible `07 // OPTICS & COMPOSITION MATRIX` |
| Right Column (`7 cols`) | `06` CLI flags & finisher toggle, collapsible `48-DOMAIN MATRIX`, `VisualBlueprintPanel`, 2-column Studio Deck (`Output Terminal` + `OpticsViewfinder`), `Mutation Log` |

## Local Development

```bash
npm install
npm run dev
```

## Typecheck & Production Build

```bash
npx tsc --noEmit
npm run build
```

## Repository Structure

```text
src/
├── App.tsx                        # Unified POPARTOZ × OPTICS studio shell & handlers
├── index.css                      # Swiss Brutalist + dual-mode OPTICS CSS tokens
├── main.tsx                       # React entry point
├── types/studio.ts                # Shared TypeScript interfaces
├── data/
│   ├── popartozData.ts            # 48 themes, actions, legwear, prefixes, CLI presets
│   └── opticsData.ts              # 10 sections, 82 SVG options, 6 presets, RU/EN i18n
├── utils/
│   ├── opticsPrompt.ts            # OPTICS sentence builder & mutation helper
│   └── promptAssembler.ts         # Unified master prompt assembler & finisher resolver
└── components/
    ├── ui/Primitives.tsx          # Swiss Brutalist UI primitives
    ├── PopartozBlueprint.tsx      # 5-card visual blueprint & SVG previews
    ├── OpticsViewfinder.tsx       # Live 16:9 composite viewfinder & presets
    └── OpticsSectionPanel.tsx     # Collapsible 10-section / 82-option matrix
```
