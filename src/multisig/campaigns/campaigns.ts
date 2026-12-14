import type {CampaignDefinition, CampaignVisual} from './types';
import {films} from './catalog.mjs';
import {validateCampaigns} from './validation';

// Keep the same example across the three shots. Phase, not marketing copy,
// selects the screen. A shot may replace the rows (e.g. a new document version).
const exhibit = (example: CampaignVisual) =>
  (phase: NonNullable<CampaignVisual['phase']>, rows = example.rows): CampaignVisual =>
    ({...example, phase, rows});

const agreement = exhibit({kind: 'document-record', badge: 'Print agreement', rows: ['Version 1', 'Delivery: 12 June', 'Approved']});
const jobs = exhibit({kind: 'task-payout', badge: 'Print shop', rows: ['Illustration', '40 ada', 'Lettering', '25 ada']});
const transfer = exhibit({kind: 'token-flow-capture'});
const alerts = exhibit({kind: 'notification-prefs', badge: 'Design fund', rows: ['Carol', 'carol@example.org']});
const record = exhibit({
  kind: 'vote-record', badge: 'Example DRep', actionType: 'Info Action', vote: 'Yes',
  rows: ['Quarterly voting summary', 'One list would make recent decisions easier to find.'],
});
const pool = exhibit({
  kind: 'pool-delegation', badge: 'Cedar Pool',
  // Ticker, then illustrative Select Stake Pool metrics (no APY).
  rows: ['CEDAR', '₳ 12.4M', '42%', '2.1%'],
});
const chat = exhibit({kind: 'treasury-chat', badge: 'Travel fund', rows: ['How much ada is free?', '30 ada', '70 ada']});
const discovery = exhibit({kind: 'onchain-discovery', badge: 'Studio fund', rows: ['1854', 'Alice']});
const cbor = exhibit({kind: 'cbor-import', badge: 'Studio fund', rows: ['atLeast', '2', '3']});

const campaigns = [
  {
    ...films.setup, category: 'onboarding', audio: 'bed-01.mp3', preset: 'onboarding',
    copy: {
      eyebrow: 'Shared wallet setup',
      hook: 'Three teammates. Two signatures.',
      support: 'Choose who can spend from one shared wallet.',
      beats: [
        {label: 'Name the wallet', detail: 'Connect your own Cardano wallet, then name your team’s shared wallet.',
          visual: {kind: 'wallet-setup', badge: 'New Mesh Multisig wallet', rows: ['Wallet name', 'Studio fund']}},
        {label: 'Invite the signers', detail: 'Share the setup link. Each teammate joins with their own wallet.',
          visual: {kind: 'signers-preview', badge: 'Studio fund'}},
        {label: 'Choose any two', detail: 'Check the names and save the rule. No one can spend alone.',
          visual: {kind: 'hero-mark', badge: 'Studio fund', rows: ['Shared wallet', 'Any 2 of 3 signers']}},
      ],
      cta: 'Create a shared wallet',
    },
  },
  {
    ...films.documents, category: 'promo', audio: 'bed-02.mp3', preset: 'promo-hero',
    features: {showHookVisual: false},
    copy: {
      eyebrow: 'Document sign-off',
      hook: 'Which version did we approve?',
      support: 'Check the signatures, not the filename.',
      beats: [
        {label: 'The original agreement', detail: 'The team signed for delivery on June 12.', visual: agreement('first')},
        {label: 'Move delivery to June 19', detail: 'The new version needs fresh approvals.',
          visual: agreement('second', ['Version 2', 'Delivery: 19 June', '0 approvals'])},
        {label: 'Check the original proof', detail: 'Open the version 1 proof at /verify. No wallet needed.', visual: agreement('result')},
      ],
      cta: 'Verify a document', ctaPath: '/verify',
    },
  },
  {
    ...films.tasks, category: 'feature', audio: 'bed-03.mp3', preset: 'feature-demo',
    features: {showHookVisual: false},
    copy: {
      eyebrow: 'Task payouts',
      hook: 'Two finished jobs. One payout.',
      support: 'Pay contributors from the task board.',
      beats: [
        {label: 'Pick the finished jobs', detail: 'Select two tasks in Done that have payment recipients.', visual: jobs('first')},
        {label: 'Check who gets what', detail: 'Bob gets 40 ada for illustration. Carol gets 25 for lettering.',
          visual: jobs('second', ['Bob', '40 ada', 'Carol', '25 ada'])},
        {label: 'Prepare the payout', detail: 'Confirm the preview. Both tasks now link to one unsigned transaction.', visual: jobs('result')},
      ],
      cta: 'Open your task board',
    },
  },
  {
    ...films.history, category: 'promo', audio: 'bed-04.mp3', preset: 'promo-split',
    masthead: 'Token flow', hookVisual: {kind: 'token-flow-capture'},
    copy: {
      eyebrow: 'Transaction history',
      hook: 'Where did those 10 ada go?',
      support: 'Open Token Flow on any transaction in Transactions—then follow the branches.',
      beats: [
        {label: 'Start with the input', detail: 'The shared wallet supplied 10 ada. Only part of it went to the recipient.', visual: transfer('first')},
        {label: 'Follow the payment', detail: 'The upper branch shows 5 ada sent to an external address.', visual: transfer('second')},
        {label: 'Follow the change', detail: '4.822355 ada went back to the shared wallet. The network fee was 0.177645 ada.', visual: transfer('result')},
      ],
      cta: 'Try the Features demo', ctaPath: '/features',
    },
  },
  {
    ...films.alerts, category: 'feature', audio: 'bed-05.mp3', preset: 'feature-demo',
    features: {showHookVisual: false},
    copy: {
      eyebrow: 'Email notifications',
      hook: 'Which requests reach your inbox?',
      support: 'Carol wants payment alerts for one wallet.',
      beats: [
        {label: 'Verify your email', detail: 'Confirm the address where you want signing requests to arrive.', visual: alerts('first')},
        {label: 'Pick the wallet', detail: 'In the wallet’s notification settings, turn on email for your signer.', visual: alerts('second')},
        {label: 'Save just the alerts you want', detail: 'Keep transaction requests on. Leave message-signing requests off.', visual: alerts('result')},
      ],
      cta: 'Set your email alerts',
    },
  },
  {
    ...films.votes, category: 'feature', audio: 'bed-06.mp3', preset: 'governance',
    features: {showHookVisual: false},
    copy: {
      eyebrow: 'Public voting records',
      hook: 'How did your representative vote?',
      support: 'Look up a Cardano representative’s voting record. No wallet needed.',
      beats: [
        {label: 'Find your representative', detail: 'Open the DRep explorer and select a representative.', visual: record('first')},
        {label: 'Find the proposal', detail: 'A non-binding poll asks: should we publish a quarterly voting summary?', visual: record('second')},
        {label: 'Read the reason', detail: 'Some votes include a written rationale. Open it alongside the vote.', visual: record('result')},
      ],
      cta: 'Explore DRep votes', ctaPath: '/governance/drep',
    },
  },
  {
    ...films.staking, category: 'feature', audio: 'bed-07.mp3', preset: 'feature-demo',
    features: {showHookVisual: false},
    copy: {
      eyebrow: 'Stake & earn rewards',
      hook: 'Delegate stake. Keep your ada.',
      support: 'Delegate your treasury to a Cardano stake pool. Withdrawals still need multisig.',
      beats: [
        {
          label: 'Select a stake pool',
          detail: 'In Staking, open Select Stake Pool and pick the pool that should receive the delegation.',
          visual: pool('first'),
        },
        {
          label: 'Register and delegate',
          detail: 'With Status Inactive, create Register & delegate. If you are not already delegated to a DRep, it uses Auto-Abstain. Ada stays in the shared wallet.',
          visual: pool('second'),
        },
        {
          label: 'Wait for co-signers',
          detail: 'The pending proposal names Cedar Pool. It is not on-chain until co-signers approve.',
          visual: pool('result'),
        },
      ],
      cta: 'Open Staking',
    },
  },
  {
    ...films.chat, category: 'promo', audio: 'bed-08.mp3', preset: 'mcp-agent',
    features: {showHookVisual: false, showEyebrow: true},
    copy: {
      eyebrow: 'Treasury chat · MCP',
      hook: 'What’s still available to spend?',
      support: 'A pending payment can tie up part of your balance.',
      beats: [
        {label: 'Ask about the travel fund', detail: 'Your connected assistant only needs permission to read the wallet.', visual: chat('first')},
        {label: 'Leave out reserved funds', detail: 'The lookup skips wallet outputs already used by pending transactions.', visual: chat('second')},
        {label: 'Read the free balance', detail: 'Here, the remaining outputs total 70 ada before fees. Nothing was sent.', visual: chat('result')},
      ],
      cta: 'Ask your treasury', ctaPath: '/docs/mcp',
    },
  },
  {
    ...films.discovery, category: 'onboarding', audio: 'bed-01.mp3', preset: 'onboarding',
    copy: {
      eyebrow: 'CIP-0146 on-chain',
      hook: 'Register once. Let co-signers discover it.',
      support: 'Create the wallet first. Registration is a separate step on Info.',
      beats: [
        {
          label: 'Register from Info',
          detail: 'Open Register Wallet. Mesh prepares a CIP-0146 registration with label 1854.',
          visual: discovery('first'),
        },
        {
          label: 'Sign like any spend',
          detail: 'Co-signers approve the pending CIP-0146 wallet registration. Then it goes on-chain.',
          visual: discovery('second'),
        },
        {
          label: 'Discover on-chain',
          detail: 'Co-signers open Import → Discover on-chain, find the wallet, and import. No funds move.',
          visual: discovery('result'),
        },
      ],
      cta: 'Discover on-chain', ctaPath: '/wallets/import-wallet?tab=discover',
    },
  },
  {
    ...films.cborImport, category: 'onboarding', audio: 'bed-02.mp3', preset: 'onboarding',
    copy: {
      eyebrow: 'Import · Paste CBOR',
      hook: 'Have the script hex? Rebuild the wallet.',
      support: 'Paste native-script CBOR from an explorer, list every signer, then import.',
      beats: [
        {
          label: 'Paste the script CBOR',
          detail: 'Open Import → Paste CBOR. Name the wallet and paste the hex. Mesh decodes the signing policy.',
          visual: cbor('first'),
        },
        {
          label: 'List every signer',
          detail: 'One address per line. Key hashes must match the CBOR, and your connected stake address must be included.',
          visual: cbor('second'),
        },
        {
          label: 'Review and import',
          detail: 'Confirm the policy and hash match, then import. The script is reconstructed; no funds move.',
          visual: cbor('result'),
        },
      ],
      cta: 'Paste CBOR', ctaPath: '/wallets/import-wallet?tab=cbor',
    },
  },
] satisfies CampaignDefinition[];

export const multisigCampaigns = validateCampaigns(campaigns);
