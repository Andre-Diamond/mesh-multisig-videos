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
- `scripts/render-videos.mjs` — batch render manifest (follow-up exports)
- `out/multisig/README.md` — inventory linking composition IDs to planned outputs

## Rules

- Preserve composition IDs (`Multisig-NN-Slug`) and planned output filenames unless explicitly migrating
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

Render (follow-up):

```bash
npm run render:multisig -- --numbers=01
npm run render:multisig
```

## Verification

- `npm run typecheck`
- `npm run compositions` (runs campaign validation)
- Inspect compositions in Studio for text fit and accurate mock demos
