export type CampaignCategory = 'promo' | 'feature' | 'onboarding';

export type MultisigPresetId =
  | 'promo-hero' | 'promo-split' | 'feature-demo' | 'governance' | 'mcp-agent' | 'onboarding';

export type SceneFeatures = {
  showHookVisual: boolean;
  showProgress: boolean;
  showEyebrow: boolean;
};

export type CampaignVisualKind =
  | 'hero-mark'
  | 'threshold-ring'
  | 'signer-list'
  | 'signers-preview'
  | 'pending-tx'
  | 'governance-ballot'
  | 'mcp-connect'
  | 'wallet-setup'
  | 'invite-link'
  | 'stake-certificate'
  | 'agent-consent'
  | 'document-record'
  | 'task-payout'
  | 'token-flow'
  | 'token-flow-capture'
  | 'notification-prefs'
  | 'vote-record'
  | 'pool-delegation'
  | 'treasury-chat'
  | 'wallet-import'
  | 'script-collateral';

export type CampaignVisual = {
  kind?: CampaignVisualKind;
  phase?: 'first' | 'second' | 'result';
  badge?: string;
  rows?: string[];
  /** Collected vs required signatures on this transaction (not roster size). */
  quorum?: {signed: number; total: number};
  amount?: string;
  actionType?: string;
  vote?: 'Yes' | 'No' | 'Abstain';
};

export type CampaignBeat = {
  label: string;
  detail: string;
  metric?: string;
  visual?: CampaignVisual;
};

export type CampaignCopy = {
  eyebrow: string;
  hook: string;
  support: string;
  beats: CampaignBeat[];
  cta: string;
  /** Public product path to show beside this action, when one exists. */
  ctaPath?: `/${string}`;
};

export type CampaignDefinition = {
  number: string;
  slug: string;
  category: CampaignCategory;
  audio: string;
  preset: MultisigPresetId;
  /** Editorial masthead override for a subject using another film's template. */
  masthead?: string;
  features?: Partial<SceneFeatures>;
  hookVisual?: CampaignVisual;
  beatFrames?: number;
  copy: CampaignCopy;
};
