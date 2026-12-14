# Mesh Multisig Videos

Remotion studio for Mesh Multisig social videos — feature demos, onboarding tutorials, and promotional clips.

Format: **1080×1920**, **30fps**, vertical.

## Quick start

```bash
npm install
```

Drop eight music beds into `public/music/` as `bed-01.mp3` … `bed-08.mp3` (see that folder’s README). Studio lists compositions without them; preview/render with audio needs the files.

```bash
npm run studio
npm run typecheck
npm run compositions
```

## Compositions

Ten campaigns live in [campaigns.ts](src/multisig/campaigns/campaigns.ts). Studio and the batch renderer use the same [campaign catalog](src/multisig/campaigns/catalog.mjs): for example, `Multisig-02-DocumentSignOff` exports as `02-document-sign-off.mp4`. The two-digit numbers stay the same when a film is retitled.

| ID | Category | Topic |
|----|----------|-------|
| `Multisig-01-SharedWalletSetup` | onboarding | Set up a shared wallet |
| `Multisig-02-DocumentSignOff` | promo | Verify a document version |
| `Multisig-03-BatchTaskPayouts` | feature | Batch two task payouts |
| `Multisig-04-TokenFlowHistory` | promo | Trace a past transfer |
| `Multisig-05-SignerEmailAlerts` | feature | Choose signer email alerts |
| `Multisig-06-DRepVotingRecord` | feature | Read a DRep’s voting record |
| `Multisig-07-TreasuryStaking` | feature | Delegate treasury stake |
| `Multisig-08-MCPAvailableFunds` | promo | Ask what’s available to spend |
| `Multisig-09-OnchainWalletDiscovery` | onboarding | Register and discover on-chain |
| `Multisig-10-CBORWalletImport` | onboarding | Import a wallet from CBOR |

The `Scenes-SharedWalletSetup` folder previews film 01’s hook, first beat and end card. The helper IDs remain `Multisig-Scene-Hook`, `Multisig-Scene-Beat`, and `Multisig-Scene-End`.

## Choose a style

Open **Multisig → Style-Previews** in Studio to compare the same shared-wallet example across all six templates. They share the app’s dark zinc surfaces, Geist Sans, restrained Aurora background and near-white CTA. Choose a preset for how the story **moves**, not for a palette. **Campaigns** contains the actual films; the batch render command excludes template previews.

- **Kinetic poster** (`promo-hero`, 02): large moving type and quick cuts contrast two versions of an agreement.
- **Schematic** (`promo-split`, 04): a signal traces a route from left to right.
- **Walkthrough** (`feature-demo`, 03, 05, 07, 10): a panel lifts into focus and holds still for inspection.
- **Governance briefing** (`governance`, 06): the record is revealed, then a short underline draws attention to the finding.
- **MCP workbench** (`mcp-agent`, 08): the prompt arrives first; the response follows in a separate panel.
- **Numbered field guide** (`onboarding`, 01, 09): a rolling step number leads each instruction into place.

Select a campaign or preview, then open its **Props** panel. `showHookVisual` adds or removes the opening mockup; `showProgress` controls the body-scene progress footer; `showEyebrow` controls the small heading above the main headline. These switches do not alter timing or music.

To change the authored defaults, edit the campaign’s `preset` and `features` in [campaigns.ts](src/multisig/campaigns/campaigns.ts). For example, `features: {showHookVisual: false, showProgress: true}` gives a tutorial a text-first opening and visible progress. Unspecified switches inherit the [preset defaults](src/multisig/campaigns/presets.ts). Use `hookVisual` for a custom opening example, and `visual.kind` on a beat to select its mockup directly. For a quorum visual, `signed` is the number collected and `total` is the number required, not the size of the signer roster.

## Render

```bash
npm run render:multisig -- --numbers=01
npm run render:multisig
```

Outputs land under `out/multisig/videos/`. Inventory: [`out/multisig/README.md`](out/multisig/README.md).

## Brand & claims

See [approved claims](context/multisig.md), [public feature-showcase image sources](context/showcase.md) and the [agent guide](AGENTS.md).
