import type {CampaignDefinition, CampaignCopy, CampaignVisual, MultisigPresetId} from './types';

// Hold the subject, screen, and feature switches constant so differences in
// playback come from the template, not from six different illustrations.
const roster: CampaignVisual = {kind: 'signer-list', badge: 'Studio fund', rows: ['Alice', 'Bob', 'Carol']};
const copy: CampaignCopy = {
  eyebrow: 'Shared wallet setup',
  hook: 'Three teammates. Two signatures.',
  support: 'Choose who can spend from one shared wallet.',
  beats: [
    {metric: 'Wallet details', label: 'Name the wallet', detail: 'Start with a name your team will recognize.',
      visual: {kind: 'wallet-setup', badge: 'New Mesh Multisig wallet', rows: ['Wallet name', 'Studio fund']}},
    {metric: 'Signer roster', label: 'Invite the signers', detail: 'Each teammate joins with their own wallet.', visual: roster},
    {metric: 'Spending rule', label: 'Choose any two', detail: 'Check the names and save the rule. No one can spend alone.',
      visual: {kind: 'hero-mark', badge: 'Studio fund', rows: ['Shared wallet', 'Any 2 of 3 signers']}},
  ],
  cta: 'Create a shared wallet',
};

const presetOrder: MultisigPresetId[] = [
  'promo-hero', 'promo-split', 'feature-demo', 'governance', 'mcp-agent', 'onboarding',
];

export const presetPreviewCampaigns: CampaignDefinition[] = presetOrder.map((preset, index) => ({
  number: String(index + 1).padStart(2, '0'),
  slug: preset.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(''),
  category: preset.startsWith('promo') ? 'promo' : preset === 'onboarding' ? 'onboarding' : 'feature',
  preset, audio: `bed-0${index + 1}.mp3`, hookVisual: roster,
  features: {showHookVisual: true, showEyebrow: true, showProgress: true},
  copy,
}));
