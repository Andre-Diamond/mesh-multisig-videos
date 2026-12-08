# Agent guide — Mesh Multisig videos

## Purpose

Remotion studio for Mesh Multisig social videos (feature demos, onboarding, promos). Vertical output: **1080×1920 @ 30fps**.

## Read first

1. `context/multisig.md` — approved claims, naming, CTAs
2. Campaign definitions in `src/multisig/campaigns/campaigns.ts` — presentation copy lives here
3. This file for folder layout and workflow

## Repository map

- `src/shared/` — theme, brand components, BedAudio, fonts
- `src/multisig/components/` — HookScaffold, BodyScaffold, EndCard, motion
- `src/multisig/campaigns/` — types, definitions, CampaignVideo, visuals, validation
- `src/multisig/compositions.tsx` — composition registration
- `public/brand/` — Mesh logos
- `public/music/` — drop `bed-01.mp3` … `bed-08.mp3` before audio preview/render
- `src/multisig/campaigns/catalog.mjs` — campaign subjects, Studio IDs and export basenames
- `scripts/render-videos.mjs` — batch renderer using that catalog
- `out/multisig/README.md` — inventory linking composition IDs to local exports

## Rules

- Preserve composition IDs (`Multisig-NN-Slug`) and planned output filenames unless explicitly migrating
- Choose the campaign's `preset` by subject (poster, quorum, walkthrough, briefing, MCP or field guide). Compare `Multisig/Style-Previews` in Studio before choosing. `features` overrides the preset's hook visual, progress footer and eyebrow settings.
- Keep timing in `getCampaignTimeline`: hard cuts do not overlap; fades and wipes do. Studio scene helpers, full campaigns and music use those same durations.
- Beats pick visuals via `visual.kind` — do not parse marketing copy to choose visuals
- Keep hooks concise; beat labels short; details roughly two lines
- Reuse HookScaffold, BodyScaffold, ProgressFooter, MeshEndCard
- Music peak `0.55` with 45-frame fades unless intentionally testing another mix
- Claims must stay within `context/multisig.md`

## Workflow

```bash
npm install
# Drop music beds into public/music/ (bed-01.mp3 … bed-08.mp3)
npm run studio
npm run typecheck
npm run compositions
```

Render:

```bash
npm run render:multisig -- --numbers=01
npm run render:multisig
```

## Verification

- `npm run typecheck`
- `npm run compositions` (runs campaign validation)
- Inspect compositions in Studio for text fit and accurate mock demos
