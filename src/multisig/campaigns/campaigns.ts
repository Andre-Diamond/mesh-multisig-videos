import type {CampaignDefinition} from './types';
import {validateCampaigns} from './validation';

const campaigns: CampaignDefinition[] = [
  {
    number: '01',
    slug: 'ProductIntro',
    category: 'promo',
    audio: 'bed-01.mp3',
    hookLayout: 'split',
    copy: {
      eyebrow: 'Mesh Multisig',
      hook: 'Manage Cardano treasuries with multisig security',
      support: 'Free, open-source, Cardano-native wallet built by Mesh for teams and organizations.',
      beats: [
        {
          label: 'Secure treasuries together',
          detail: 'Multi-signature security so no single key can move funds alone.',
          metric: 'Treasury',
          visual: {
            kind: 'hero-mark',
            badge: 'Team treasury',
            rows: ['Secure Treasuries', 'Participate in Governance', 'Collaborate'],
          },
        },
        {
          label: 'Built for teams and DAOs',
          detail: 'Invite verified signers, manage wallets, and keep a full transaction history.',
          visual: {
            kind: 'signer-list',
            badge: 'Collaboration',
            rows: ['Invite signers', 'Shared wallets', 'Clear history'],
          },
        },
        {
          label: 'Open and Cardano-native',
          detail: 'Use with your favorite DApps and automate with bots or MCP — you keep the keys.',
          visual: {
            kind: 'mcp-connect',
            badge: 'Open platform',
            rows: ['DApps ready', 'Bot API', 'MCP agents'],
          },
        },
      ],
      cta: 'Secure your treasury',
    },
  },
  {
    number: '02',
    slug: 'QuorumExplainer',
    category: 'promo',
    audio: 'bed-02.mp3',
    copy: {
      eyebrow: 'How multisig works',
      hook: 'Every transaction needs a quorum',
      support: 'No single point of failure — set your own threshold: at least N, all, or any.',
      beats: [
        {
          label: 'Set your threshold',
          detail: 'Choose at least N-of-M, require everyone, or allow any signer — your rules.',
          metric: 'M-of-N',
          visual: {
            kind: 'threshold-ring',
            badge: 'At least 3 of 5',
            rows: ['At least N', 'All signers', 'Any signer'],
          },
        },
        {
          label: 'Every signer is invited',
          detail: 'Co-signers join via invite and verify with their wallet — no shared seed phrases.',
          visual: {
            kind: 'signer-list',
            badge: 'Verified signers',
            rows: ['Owner invites', 'Wallet connect', 'Cryptographic verify'],
          },
        },
        {
          label: 'No single point of failure',
          detail: 'Funds move only when the quorum is reached. One lost key does not drain the treasury.',
          visual: {
            kind: 'pending-tx',
            badge: 'Quorum gate',
            rows: ['Signatures collected', 'Threshold checked', 'Then submit'],
          },
        },
      ],
      cta: 'Create a multisig wallet',
    },
  },
  {
    number: '03',
    slug: 'CreateWallet',
    category: 'feature',
    audio: 'bed-03.mp3',
    copy: {
      eyebrow: 'Feature demo',
      hook: 'Create your first multisig wallet in minutes',
      support: 'Name the wallet, add signers, and pick the approval threshold that fits your team.',
      beats: [
        {
          label: 'Start a new wallet',
          detail: 'Connect your Cardano wallet and open the new-wallet flow.',
          metric: 'Step 1',
          visual: {
            kind: 'hero-mark',
            badge: 'New wallet',
            rows: ['Connect wallet', 'Name treasury', 'Continue'],
          },
        },
        {
          label: 'Add co-signers',
          detail: 'List the people or bots who will share control of the treasury.',
          visual: {
            kind: 'signer-list',
            badge: 'Signers',
            rows: ['You — owner', 'Teammate', 'Optional bot'],
          },
        },
        {
          label: 'Pick the threshold',
          detail: 'Decide how many signatures are required before any spend or vote can go through.',
          visual: {
            kind: 'threshold-ring',
            badge: 'Choose quorum',
            rows: ['2 of 3', '3 of 5', 'All required'],
          },
        },
      ],
      cta: 'Open Mesh Multisig',
    },
  },
  {
    number: '04',
    slug: 'InviteSigners',
    category: 'feature',
    audio: 'bed-04.mp3',
    copy: {
      eyebrow: 'Feature demo',
      hook: 'Invite and verify signers',
      support: 'Share an invite link. Signers connect their wallet and join with cryptographic verification.',
      beats: [
        {
          label: 'Send an invite link',
          detail: 'Generate a secure invite from the wallet and share it with your co-signer.',
          metric: 'Invite',
          visual: {
            kind: 'signer-list',
            badge: 'Invite link',
            rows: ['Copy invite URL', 'Share securely', 'Track status'],
          },
        },
        {
          label: 'Connect to accept',
          detail: 'The invitee opens the link, connects their wallet, and confirms identity.',
          visual: {
            kind: 'hero-mark',
            badge: 'Wallet connect',
            rows: ['Open invite', 'Connect wallet', 'Accept role'],
          },
        },
        {
          label: 'Verified on the roster',
          detail: 'Once accepted, they appear as a verified signer ready for the next quorum.',
          visual: {
            kind: 'signer-list',
            badge: 'Verified',
            rows: ['Ada — owner', 'Ben — verified', 'Cy — pending'],
          },
        },
      ],
      cta: 'Invite your team',
    },
  },
  {
    number: '05',
    slug: 'PendingTx',
    category: 'feature',
    audio: 'bed-05.mp3',
    copy: {
      eyebrow: 'Feature demo',
      hook: 'See who still needs to sign',
      support: 'Pending transactions show status, purpose, and which co-signers are left.',
      beats: [
        {
          label: 'Build the transaction',
          detail: 'Create a spend or governance action and send it to the signing queue.',
          metric: 'Build',
          visual: {
            kind: 'pending-tx',
            badge: 'New proposal',
            rows: ['Amount set', 'Purpose noted', 'Awaiting signs'],
          },
        },
        {
          label: 'Collect signatures',
          detail: 'Each signer reviews and approves in their own session — no shared keys.',
          visual: {
            kind: 'signer-list',
            badge: 'Co-sign',
            rows: ['Ada signed', 'Ben reviewing', 'Cy waiting'],
          },
        },
        {
          label: 'Submit when ready',
          detail: 'When the quorum is met, submit on-chain with a clear history of who signed.',
          visual: {
            kind: 'pending-tx',
            badge: 'Ready to submit',
            rows: ['Quorum met', 'History saved', 'Submit tx'],
          },
        },
      ],
      cta: 'Review pending txs',
    },
  },
  {
    number: '06',
    slug: 'GovernanceVote',
    category: 'feature',
    audio: 'bed-06.mp3',
    copy: {
      eyebrow: 'Feature demo',
      hook: 'Vote on Cardano governance together',
      support: 'Browse active proposals and cast a team vote that still requires your multisig quorum.',
      beats: [
        {
          label: 'Browse active proposals',
          detail: 'See what is live on-chain and open the proposal your team wants to decide on.',
          metric: 'Governance',
          visual: {
            kind: 'governance-ballot',
            badge: 'Active proposals',
            rows: ['Filter by epoch', 'Open details', 'Discuss off-chain'],
          },
        },
        {
          label: 'Choose Yes, No, or Abstain',
          detail: 'Draft the vote as a pending transaction so every co-signer can review.',
          visual: {
            kind: 'governance-ballot',
            badge: 'Team ballot',
            rows: ['Yes selected', 'Rationale optional', 'Needs quorum'],
          },
        },
        {
          label: 'Sign and submit as a team',
          detail: 'Collect signatures like any other treasury action — one wallet, shared voice.',
          visual: {
            kind: 'pending-tx',
            badge: 'Vote pending',
            rows: ['2 of 3 signed', 'One left', 'Then submit'],
          },
        },
      ],
      cta: 'Explore governance',
    },
  },
  {
    number: '07',
    slug: 'DRepStake',
    category: 'feature',
    audio: 'bed-07.mp3',
    copy: {
      eyebrow: 'Feature demo',
      hook: 'Register as a DRep and stake the treasury',
      support: 'Participate in governance and earn staking rewards — still gated by your multisig rules.',
      beats: [
        {
          label: 'Register your team as a DRep',
          detail: 'Create the registration transaction and gather the required signatures.',
          metric: 'DRep',
          visual: {
            kind: 'governance-ballot',
            badge: 'DRep registration',
            rows: ['Draft cert', 'Team review', 'On-chain register'],
          },
        },
        {
          label: 'Stake and earn rewards',
          detail: 'Delegate stake through the multisig so rewards flow under shared control.',
          visual: {
            kind: 'hero-mark',
            badge: 'Staking',
            rows: ['Choose pool', 'Delegate', 'Track rewards'],
          },
        },
        {
          label: 'Withdraw with quorum',
          detail: 'Reward withdrawals follow the same M-of-N process as any other spend.',
          visual: {
            kind: 'threshold-ring',
            badge: 'Withdraw rewards',
            rows: ['Check balance', 'Propose withdraw', 'Sign together'],
          },
        },
      ],
      cta: 'Open governance tools',
    },
  },
  {
    number: '08',
    slug: 'McpAgents',
    category: 'promo',
    audio: 'bed-08.mp3',
    hookLayout: 'split',
    copy: {
      eyebrow: 'AI agents',
      hook: 'Connect any AI agent',
      support: 'We speak MCP — no API key to paste, and no vendor lock-in.',
      beats: [
        {
          label: 'Plug into your agent',
          detail: 'Point your MCP client at Mesh Multisig and authorize the scopes you want.',
          metric: 'MCP',
          visual: {
            kind: 'mcp-connect',
            badge: 'mesh-multisig',
            rows: ['Add server URL', 'Authorize scopes', 'Start chatting'],
          },
        },
        {
          label: 'Reads and drafts only',
          detail: 'Agents can inspect wallets and draft actions. Submitting and signing stay with you.',
          visual: {
            kind: 'pending-tx',
            badge: 'Human in the loop',
            rows: ['Agent drafts', 'You review', 'Co-signers approve'],
          },
        },
        {
          label: 'You keep the keys',
          detail: 'No pasted secrets for day-to-day agent use — signing remains with the multisig.',
          visual: {
            kind: 'threshold-ring',
            badge: 'Keys stay with you',
            rows: ['OAuth scopes', 'No vendor lock-in', 'Quorum still required'],
          },
        },
      ],
      cta: 'Connect via MCP',
    },
  },
  {
    number: '09',
    slug: 'GettingStarted',
    category: 'onboarding',
    audio: 'bed-01.mp3',
    copy: {
      eyebrow: 'Onboarding',
      hook: 'From empty dashboard to first transaction',
      support: 'Create or import a wallet, invite signers, then review your first pending transaction.',
      beats: [
        {
          label: 'Create or import',
          detail: 'Start fresh with a new multisig or bring an existing script wallet into Mesh.',
          metric: 'Day one',
          visual: {
            kind: 'hero-mark',
            badge: 'Getting started',
            rows: ['Create wallet', 'Import wallet', 'Open Learn & Help'],
          },
        },
        {
          label: 'Invite your co-signers',
          detail: 'Share invites so the people who share the treasury can join and verify.',
          visual: {
            kind: 'signer-list',
            badge: 'Build the roster',
            rows: ['Send invites', 'Accept & verify', 'Set threshold'],
          },
        },
        {
          label: 'Review a first transaction',
          detail: 'Practice the pending-tx flow so everyone knows how approvals feel in Mesh.',
          visual: {
            kind: 'pending-tx',
            badge: 'First tx',
            rows: ['Draft a small send', 'Collect signatures', 'Submit safely'],
          },
        },
      ],
      cta: 'Start onboarding',
    },
  },
  {
    number: '10',
    slug: 'ConnectMcp',
    category: 'onboarding',
    audio: 'bed-02.mp3',
    copy: {
      eyebrow: 'Onboarding',
      hook: 'Connect via MCP in a few steps',
      support: 'Follow the MCP guide to wire your agent, pick scopes, and keep signing human.',
      beats: [
        {
          label: 'Open the MCP guide',
          detail: 'Use the docs route and Learn & Help links so setup survives after you sign in.',
          metric: 'Setup',
          visual: {
            kind: 'mcp-connect',
            badge: 'Docs ready',
            rows: ['/docs/mcp', 'Learn & Help', 'Copy config'],
          },
        },
        {
          label: 'Authorize scopes',
          detail: 'Grant only the reads and drafts your agent needs — nothing more.',
          visual: {
            kind: 'signer-list',
            badge: 'Scoped access',
            rows: ['Wallet read', 'Draft actions', 'No blind submit'],
          },
        },
        {
          label: 'Draft, then co-sign',
          detail: 'Let the agent prepare work; you and your co-signers remain the final quorum.',
          visual: {
            kind: 'pending-tx',
            badge: 'Safe automation',
            rows: ['Agent proposes', 'Humans sign', 'Treasury stays safe'],
          },
        },
      ],
      cta: 'Connect your agent',
    },
  },
];

export const multisigCampaigns = validateCampaigns(campaigns);
