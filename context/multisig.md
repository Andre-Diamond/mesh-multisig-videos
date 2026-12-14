# Mesh Multisig — approved claims for video copy

Use this file as the authority for product claims in Remotion campaigns. For the ten examples below, the linked product docs and UI in `MeshJS/multisig` are the sources. Example people, wallets, votes and amounts are illustrative, not live records.

## Naming

- Use **Mesh Multisig** wherever video copy names the product, including mock UI, hooks and end cards. Use *shared wallet* when describing the wallet itself. Keep literal URLs and API identifiers unchanged.
- Describe the example funds as the team’s wallet or the DAO’s treasury. The films are not about Cardano’s protocol treasury.
- Parent: built **by Mesh** (MeshJS)
- Site: https://multisig.meshjs.dev
- Twitter: @meshsdk

## Safe claims

- Free, open-source, Cardano-native multi-signature wallet
- Secure team or DAO treasuries with M-of-N approvals
- Invite and verify signers; no shared seed phrases as the story
- Pending transactions show who still needs to sign
- Participate in Cardano governance together (proposals, DRep, staking)
- Connect AI agents via MCP — reads and drafts only; signing stays with humans / co-signers
- No API key to paste for MCP day-to-day; no vendor lock-in
- Bot / REST API for builders (OpenAPI at `/api-docs`)
- Use with favorite DApps (multisig-aware integrations)

## Source map for the ten films

1. **Shared wallet:** [Getting Started](https://github.com/MeshJS/multisig/blob/preprod/src/data/getting-started.ts). Each signer connects their own wallet. End with a named treasury configured for any two of Alice, Bob and Carol.
2. **Document sign-off:** [Sign-Off MVP](https://github.com/MeshJS/multisig/blob/preprod/vault/features/Document%20Sign-Off%20MVP.md). Changing a delivery date creates a new version with zero approvals. Verify the original version's JSON proof at `/verify`, without a wallet. This is off-chain.
3. **Task payouts:** [board and payout states](https://github.com/MeshJS/multisig/blob/preprod/src/components/pages/wallet/tasks/README.md). Select two Done tasks with recipients; confirming their combined preview leaves a linked transaction awaiting signatures, not two paid tasks.
4. **Token flow:** Trace the transaction in the [supplied flow diagram](../public/showcase/token-flow-history.png): a 10 ada input, a 5 ada payment, 4.822355 ada in change and a 0.177645 ada network fee. The film uses the still, not live chain data. In-app, the same React Flow diagrams open from **Token Flow** on pending or settled transactions under the wallet’s [Transactions](https://github.com/MeshJS/multisig/blob/preprod/src/components/pages/wallet/transactions/index.tsx) page ([collapsible section](https://github.com/MeshJS/multisig/blob/preprod/src/components/common/token-flow/token-flow-section.tsx)). The [public Features demo](https://github.com/MeshJS/multisig/blob/preprod/src/components/pages/homepage/token-flow-demo.tsx) uses preprod; the screenshot itself does not identify a network.
5. **Notifications:** [notification settings](https://github.com/MeshJS/multisig/blob/preprod/vault/features/Email%20Notification%20Center.md). After email verification, each signer can opt in per wallet and distinguish transaction requests from signable payloads. End on saved settings, not guaranteed delivery.
6. **Voting record:** [public DRep explorer](https://github.com/MeshJS/multisig/blob/preprod/vault/features/DRep%20Vote%20History%20Explorer.md). Find a representative's recorded vote without a connected wallet. Show a labeled example of an available rationale; not every vote has one.
7. **Staking:** wallet [Staking page](https://github.com/MeshJS/multisig/blob/preprod/src/components/pages/wallet/staking/index.tsx) — **Select Stake Pool**, then **Register & delegate** when Status is Inactive. If the treasury is not already delegated to a DRep, staking defaults to **Auto-Abstain** (protocol value `Always Abstain`). Co-signers are still required. Features copy: *Delegate your treasury to any Cardano stake pool and withdraw rewards securely through multisig.* Do not show APY or an already-delegated rewards card; reviewing the pending proposal is not submitting it, transferring the treasury balance or guaranteeing rewards.
8. **Treasury chat:** [MCP tools and scopes](https://github.com/MeshJS/multisig/blob/preprod/src/data/mcp-tools.ts). With `wallets:read`, `multisig_list_free_utxos` lists outputs not locked by pending transactions. End on a chat summary of free inputs before fees, not a transfer quote or new transaction.
9. **On-chain register & discover:** [Register Wallet](https://github.com/MeshJS/multisig/blob/preprod/src/components/pages/wallet/info/register-wallet.tsx) publishes optional [CIP-0146](https://github.com/MeshJS/multisig/blob/preprod/vault/features/Wallet%20V2%20Registration%20%26%20Discovery.md) metadata (label **1854**) via a normal multisig self-spend. Creating a wallet does **not** auto-register. Co-signers use [Import → Discover on-chain](https://github.com/MeshJS/multisig/blob/preprod/src/components/pages/homepage/wallets/import-wallet-flow/source/discover-tab.tsx). Import reconstructs the script from the registration; it does not move funds. Do not claim addresses are stored on-chain (metadata uses key hashes) or that any viewer can import (participants only).
10. **CBOR wallet import:** [Import → Paste CBOR](https://github.com/MeshJS/multisig/blob/preprod/src/components/pages/homepage/wallets/import-wallet-flow/source/cbor-tab.tsx). Reconstruct from native-script CBOR hex (e.g. from a chain explorer) plus the full signer list when there is no origin instance. Mesh decodes the policy, checks key hashes and script hash against the listed signers, and requires the connected stake address in that list. Import reconstructs the script; it does not move funds. Do not claim this restores a seed phrase or transfers balances.

The [social video brief](https://github.com/MeshJS/multisig/blob/preprod/vault/features/Social%20Video%20Creation.md) asks for finished exports and links to their Remotion source, not a roadmap preview. Don't present planned vesting, on-chain document checkpoints or Midnight payout metadata research as available features.

## Avoid

- Guaranteeing security outcomes or fund safety beyond “quorum required”
- Claiming MCP can sign or broadcast (the separately scoped bot API is a different interface)
- Calling the product only “Mesh” in end cards
- Inventing partners, pricing, or capabilities not supported by the linked product evidence

## CTAs

Prefer short actions: Secure your team’s funds, Create a shared wallet, Connect via MCP, Invite your team, Explore governance.
