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

Ten campaigns live in `src/multisig/campaigns/campaigns.ts`:

| ID | Category | Topic |
|----|----------|-------|
| `Multisig-01-ProductIntro` | promo | Treasuries with multisig security |
| `Multisig-02-QuorumExplainer` | promo | M-of-N quorum |
| `Multisig-03-CreateWallet` | feature | Create wallet + threshold |
| `Multisig-04-InviteSigners` | feature | Invite & verify |
| `Multisig-05-PendingTx` | feature | Pending co-sign |
| `Multisig-06-GovernanceVote` | feature | Team governance vote |
| `Multisig-07-DRepStake` | feature | DRep / stake |
| `Multisig-08-McpAgents` | promo | Connect AI agents (MCP) |
| `Multisig-09-GettingStarted` | onboarding | Create → invite → first tx |
| `Multisig-10-ConnectMcp` | onboarding | Connect via MCP |

Scene breakdowns for ProductIntro: `Multisig-Scene-Hook`, `Multisig-Scene-Beat`, `Multisig-Scene-End`.

## Render (follow-up)

```bash
npm run render:multisig -- --numbers=01
npm run render:multisig
```

Outputs land under `out/multisig/videos/`. Inventory: [`out/multisig/README.md`](out/multisig/README.md).

## Brand & claims

See [`context/multisig.md`](context/multisig.md) and [`AGENTS.md`](AGENTS.md).
