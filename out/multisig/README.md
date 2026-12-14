# Mesh Multisig video inventory

Three promos, five feature demos and two onboarding tutorials. Each MP4 uses the same number and subject as its Studio composition. MP4 links open local exports and can be regenerated with `npm run render:multisig` (video binaries and music are not tracked in Git).

Each source link opens the campaign definitions, which use the [shared naming catalog](../../src/multisig/campaigns/catalog.mjs). [Registration](../../src/multisig/compositions.tsx) · [product sources and scope](../../context/multisig.md).

| Film (MP4) | Category | Remotion source / composition ID |
|---|---|---|
| [01 · Set up a shared wallet](videos/01-shared-wallet-setup.mp4) | onboarding | [Multisig-01-SharedWalletSetup](../../src/multisig/campaigns/campaigns.ts) |
| [02 · Verify a document version](videos/02-document-sign-off.mp4) | promo | [Multisig-02-DocumentSignOff](../../src/multisig/campaigns/campaigns.ts) |
| [03 · Batch two task payouts](videos/03-batch-task-payouts.mp4) | feature | [Multisig-03-BatchTaskPayouts](../../src/multisig/campaigns/campaigns.ts) |
| [04 · Trace a past transfer](videos/04-token-flow-history.mp4) | promo | [Multisig-04-TokenFlowHistory](../../src/multisig/campaigns/campaigns.ts) |
| [05 · Choose signer email alerts](videos/05-signer-email-alerts.mp4) | feature | [Multisig-05-SignerEmailAlerts](../../src/multisig/campaigns/campaigns.ts) |
| [06 · Read a DRep’s voting record](videos/06-drep-voting-record.mp4) | feature | [Multisig-06-DRepVotingRecord](../../src/multisig/campaigns/campaigns.ts) |
| [07 · Delegate treasury stake](videos/07-treasury-staking.mp4) | feature | [Multisig-07-TreasuryStaking](../../src/multisig/campaigns/campaigns.ts) |
| [08 · Ask what’s available to spend](videos/08-mcp-available-funds.mp4) | promo | [Multisig-08-MCPAvailableFunds](../../src/multisig/campaigns/campaigns.ts) |
| [09 · Register and discover on-chain](videos/09-onchain-wallet-discovery.mp4) | onboarding | [Multisig-09-OnchainWalletDiscovery](../../src/multisig/campaigns/campaigns.ts) |
| [10 · Import a wallet from CBOR](videos/10-cbor-wallet-import.mp4) | onboarding | [Multisig-10-CBORWalletImport](../../src/multisig/campaigns/campaigns.ts) |

## Scene helpers (Studio only)

| Composition ID | Purpose |
|----------------|---------|
| `Multisig-Scene-Hook` | Shared wallet setup: hook |
| `Multisig-Scene-Beat` | Shared wallet setup: first beat |
| `Multisig-Scene-End` | Shared wallet setup: end card |

## Export review · 9 December 2026

All ten local MP4s passed a full video and audio decode: **1080×1920, 30 fps, H.264 + AAC**, 19–23 seconds per film (3:38.6 total). The music beds use the existing 0.55 gain and 45-frame fades. No track was silent or clipped in the decoded peak check.

The hook, three body scenes and closing action were checked for text fit and product naming in each film. Every end card reads “Manage your team’s wallet with Mesh Multisig.” The [lineup preview](videos/ten-films.png) shows one frame per export in inventory order.

To compare motion without changing the subject, [watch the six-template sampler](videos/style-motion.mp4). It plays the same wallet example across six openings and their first transitions. The [matching still sheet](videos/style-sampler.png) compares settled hooks, body scenes and end cards. Film 01’s signer image comes from the current public feature showcase; see the [source and shortlist](../../context/showcase.md).
