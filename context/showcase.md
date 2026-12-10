# Product screenshot shortlist

**Used: film 01, “Invite the signers.”** The beat shows what the team sees as signers join: `alice.ada` and `bob.cardano` have verified addresses; `carol` is still pending. These are the public preview's example identities, consistent with Alice, Bob and Carol in the Studio fund story. The badges describe signer verification, not signatures on a transaction or the wallet's spending rule.

The shot uses [a local PNG](../public/showcase/signers-preview.png) of the actual [public `SignersPreview`](https://github.com/MeshJS/multisig/blob/587a627db21198ef6b3a7d84a5c3043a7dad9063/src/components/pages/homepage/previews.tsx). It is a product feature preview with mock data, not a customer's wallet. “Studio fund” is the film's caption, outside the screenshot. The [getting-started guide](https://github.com/MeshJS/multisig/blob/587a627db21198ef6b3a7d84a5c3043a7dad9063/src/data/getting-started.ts) confirms that the creator shares an invitation link and each co-signer connects their own wallet.

**Capture recipe.** At product revision `587a627db21198ef6b3a7d84a5c3043a7dad9063`, render `SignersPreview` on its own, in dark mode, with the product's Tailwind config, globals, Geist Sans, original `Badge`, avatars and icons. At 280 CSS px wide, capture the three-row group plus 6 CSS px on each side at 4× device scale (258 × 187 CSS px → 1032 × 748 PNG). This cuts the faux window bar and margins, not the handles, short addresses or status badges. No labels were replaced or painted onto the pixels. Remotion loads the local still; it needs neither the product checkout nor a network connection to retrieve it.

**Used: film 04, Token Flow History.** The [991 × 298 transaction diagram](../public/showcase/token-flow-history.png) was supplied for this film. The hook shows it in full; step 1 enlarges the wallet input. Steps 2 and 3 share one crop that keeps the transaction, both output addresses and the network fee connected. Step 2 outlines the external payment; step 3 outlines the change returning to the wallet, then the fee. The figures come from the image; no names, addresses or network designation were inferred.

## Nine historical candidates

Source: [`MeshJS/multisig` → `public/features` at `f35a5472461c1efabf29e341ca9bf201c07fc1a5`](https://github.com/MeshJS/multisig/tree/f35a5472461c1efabf29e341ca9bf201c07fc1a5/public/features). Each original PNG was extracted with binary `git show` into a temporary directory and inspected. None is shipped as a current screen:

- `invite-signers.png` (1056 × 866) — closest historical shot. It shows the recipient's “Invited as signer” screen, a Connect button and a named collaboration between Clarity, FluidTokens and Mesh. The [current invite landing card](https://github.com/MeshJS/multisig/blob/587a627db21198ef6b3a7d84a5c3043a7dad9063/src/components/pages/homepage/index.tsx) still asks the recipient to connect, but the surrounding page has changed. Cropping out the conflicting wallet and partner names leaves generic instructions or an isolated button; the current roster is more informative for 01.
- `verify-signers.png` (750 × 368) — Laurent, Jingles and Matt with a one-signer rule and an address-verification tooltip. The one-of-three rule conflicts with 01's any-two setup. The current preview preserves both identity and verification state at phone size.
- `multi-wallets.png` (1190 × 1244) — “Fund13 Colab on DevKit,” “Mesh Account” and “Multisig Platform” are existing wallets. None is 01's Studio fund or 09's Library fund; the list does not show importing a JSON backup.
- `new-tx.png` (1728 × 1540) — a 123 ADA recipient form with a description and metadata. No Done tasks, combined payout preview, script input or separate collateral, so it would misrepresent 03 or 10.
- `pending-tx.png` (1482 × 860) — dated “Oct expenses” and “Pay contributor” cards show sends and co-signer responses. Neither is the unsigned transaction linked to both of 03's tasks, nor does either show which inputs remain free for 08.
- `all-tx.png` (1226 × 716) — a recent-transactions table including DRep registration and a contributor payment. It does not show film 04’s transaction graph.
- `proposals.png` (1804 × 670) — a wide proposal directory with a Japanese “Ikigai” abstract and an Info action. Film 06 uses a fictional Info action about publishing a quarterly voting summary. The directory shows neither a representative’s vote nor its rationale.
- `register-drep.png` (552 × 352) — an already registered DRep with a “Retire DRep” action. Registration is neither a voting record (06) nor a pool delegation certificate (07).
- `chat.png` (1456 × 840) — an ordinary conversation between Jingles and Felix. It is not an MCP client reading free wallet outputs (08).

## Other current public previews

- **Staking (07):** [`StakingPreview`](https://github.com/MeshJS/multisig/blob/587a627db21198ef6b3a7d84a5c3043a7dad9063/src/components/pages/homepage/previews.tsx) already shows delegation to **[MESH] Mesh Stake Pool**, an example APY, rewards and a withdrawal control. It does not show choosing Cedar Pool or reviewing an unsubmitted certificate. Keep the Cedar Pool illustration; do not use the already-delegated rewards card.
- **Token flow (04):** the [public interactive demo](https://github.com/MeshJS/multisig/blob/587a627db21198ef6b3a7d84a5c3043a7dad9063/src/components/pages/homepage/token-flow-demo.tsx) lets viewers explore transactions on preprod. It is the end-card destination, not the source of the supplied screenshot.
