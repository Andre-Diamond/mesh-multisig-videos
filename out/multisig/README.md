# Mesh Multisig video inventory

Proof scaffolding for Social Video Creation: each row links a Remotion composition to its planned export path. MP4s are produced in a follow-up render pass.

Source definitions: `src/multisig/campaigns/campaigns.ts`  
Registration: `src/multisig/compositions.tsx`

| # | Composition ID | Category | Remotion source | Planned output |
|---|----------------|----------|-----------------|----------------|
| 01 | `Multisig-01-ProductIntro` | promo | `campaigns.ts` → ProductIntro | `out/multisig/videos/01-product-intro.mp4` |
| 02 | `Multisig-02-QuorumExplainer` | promo | `campaigns.ts` → QuorumExplainer | `out/multisig/videos/02-quorum-explainer.mp4` |
| 03 | `Multisig-03-CreateWallet` | feature | `campaigns.ts` → CreateWallet | `out/multisig/videos/03-create-wallet.mp4` |
| 04 | `Multisig-04-InviteSigners` | feature | `campaigns.ts` → InviteSigners | `out/multisig/videos/04-invite-signers.mp4` |
| 05 | `Multisig-05-PendingTx` | feature | `campaigns.ts` → PendingTx | `out/multisig/videos/05-pending-tx.mp4` |
| 06 | `Multisig-06-GovernanceVote` | feature | `campaigns.ts` → GovernanceVote | `out/multisig/videos/06-governance-vote.mp4` |
| 07 | `Multisig-07-DRepStake` | feature | `campaigns.ts` → DRepStake | `out/multisig/videos/07-drep-stake.mp4` |
| 08 | `Multisig-08-McpAgents` | promo | `campaigns.ts` → McpAgents | `out/multisig/videos/08-mcp-agents.mp4` |
| 09 | `Multisig-09-GettingStarted` | onboarding | `campaigns.ts` → GettingStarted | `out/multisig/videos/09-getting-started.mp4` |
| 10 | `Multisig-10-ConnectMcp` | onboarding | `campaigns.ts` → ConnectMcp | `out/multisig/videos/10-connect-mcp.mp4` |

## Scene helpers (Studio only)

| Composition ID | Purpose |
|----------------|---------|
| `Multisig-Scene-Hook` | ProductIntro hook isolation |
| `Multisig-Scene-Beat` | ProductIntro first beat isolation |
| `Multisig-Scene-End` | ProductIntro end card isolation |

## Review checklist (after render)

- Legible text at 1080×1920
- Accurate product demonstrations (mock UI matches claims in `context/multisig.md`)
- Suitable for vertical social formats
- Audio bed present and leveled (~0.55 peak)
