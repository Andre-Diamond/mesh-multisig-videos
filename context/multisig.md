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
4. **Token flow:** Trace the transaction in the [supplied flow diagram](../public/showcase/token-flow-history.png): a 10 ada input, a 5 ada payment, 4.822355 ada in change and a 0.177645 ada network fee. The film uses the still, not live chain data. The [public Features demo](https://github.com/MeshJS/multisig/blob/preprod/src/components/pages/homepage/token-flow-demo.tsx) uses preprod; the screenshot itself does not identify a network.
5. **Notifications:** [notification settings](https://github.com/MeshJS/multisig/blob/preprod/vault/features/Email%20Notification%20Center.md). After email verification, each signer can opt in per wallet and distinguish transaction requests from signable payloads. End on saved settings, not guaranteed delivery.
6. **Voting record:** [public DRep explorer](https://github.com/MeshJS/multisig/blob/preprod/vault/features/DRep%20Vote%20History%20Explorer.md). Find a representative's recorded vote without a connected wallet. Show a labeled example of an available rationale; not every vote has one.
7. **Staking:** wallet [Staking page](https://github.com/MeshJS/multisig/blob/preprod/src/components/pages/wallet/staking/index.tsx) — **Select Stake Pool**, then **Register & delegate** when Status is Inactive. If the treasury is not already delegated to a DRep, staking defaults to **Auto-Abstain** (protocol value `Always Abstain`). Co-signers are still required. Features copy: *Delegate your treasury to any Cardano stake pool and withdraw rewards securely through multisig.* Do not show APY or an already-delegated rewards card; reviewing the pending proposal is not submitting it, transferring the treasury balance or guaranteeing rewards.
8. **Treasury chat:** [MCP tools and scopes](https://github.com/MeshJS/multisig/blob/preprod/src/data/mcp-tools.ts). With `wallets:read`, `multisig_list_free_utxos` lists outputs not locked by pending transactions. End on a chat summary of free inputs before fees, not a transfer quote or new transaction.
9. **Wallet import:** [Upload JSON](https://github.com/MeshJS/multisig/blob/preprod/src/components/pages/homepage/wallets/import-wallet-flow/source/json-tab.tsx). Use the app's wallet backup, review, then import the existing wallet. This is not a seed-phrase restore or a transfer of funds.
10. **Script collateral:** [delivered scope and preprod evidence](https://github.com/MeshJS/multisig/blob/preprod/vault/features/Plutus%20Transaction%20Controls.md). The connected signer supplies an ada-only collateral input for a Plutus spend. Show exposure separately from the payment amount; do not imply every rejected draft loses collateral or claim automatic collateral provisioning.

The [social video brief](https://github.com/MeshJS/multisig/blob/preprod/vault/features/Social%20Video%20Creation.md) asks for finished exports and links to their Remotion source, not a roadmap preview. Don't present planned vesting, on-chain document checkpoints or Midnight payout metadata research as available features.

## Avoid

- Guaranteeing security outcomes or fund safety beyond “quorum required”
- Claiming MCP can sign or broadcast (the separately scoped bot API is a different interface)
- Calling the product only “Mesh” in end cards
- Inventing partners, pricing, or capabilities not supported by the linked product evidence

## CTAs

Prefer short actions: Secure your team’s funds, Create a shared wallet, Connect via MCP, Invite your team, Explore governance.
