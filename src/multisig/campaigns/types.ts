export type CampaignCategory = 'promo' | 'feature' | 'onboarding';

export type CampaignVisualKind =
  | 'hero-mark'
  | 'threshold-ring'
  | 'signer-list'
  | 'pending-tx'
  | 'governance-ballot'
  | 'mcp-connect';

export type CampaignVisual = {
  kind?: CampaignVisualKind;
  badge?: string;
  rows?: string[];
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
};

export type CampaignDefinition = {
  number: string;
  slug: string;
  category: CampaignCategory;
  audio: string;
  beatFrames?: number;
  hookLayout?: 'center' | 'split';
  copy: CampaignCopy;
};
