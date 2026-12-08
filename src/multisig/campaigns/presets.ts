import type {CampaignDefinition, CampaignVisualKind, MultisigPresetId, SceneFeatures} from './types';

type Transition = 'fade' | 'from-bottom' | 'from-right' | 'from-left' | 'cut';
type Cycle<T> = readonly [T, ...T[]];
type Preset = SceneFeatures & {
  id: MultisigPresetId;
  masthead?: string;
  status: string;
  visualCycle: Cycle<CampaignVisualKind>;
  transitions: Cycle<Transition>;
  hookFrames: number;
  beatFrames: number;
  endFrames: number;
  overlap: number;
};

// Tempo is editorial: poster cuts are quick; demos and consent screens need
// reading time. The same template can be used across marketing categories.
export const multisigPresets: Record<MultisigPresetId, Preset> = {
  'promo-hero': {
    id: 'promo-hero', status: 'Feature spotlight',
    showHookVisual: true, showProgress: false, showEyebrow: false,
    visualCycle: ['hero-mark', 'signer-list', 'threshold-ring'],
    transitions: ['cut', 'from-right', 'cut'], hookFrames: 108, beatFrames: 124, endFrames: 100, overlap: 8,
  },
  'promo-split': {
    id: 'promo-split', status: 'Flow schematic',
    showHookVisual: true, showProgress: false, showEyebrow: true,
    visualCycle: ['wallet-setup', 'threshold-ring', 'threshold-ring'],
    transitions: ['from-left', 'fade'], hookFrames: 124, beatFrames: 148, endFrames: 110, overlap: 12,
  },
  'feature-demo': {
    id: 'feature-demo', status: 'Wallet walkthrough',
    showHookVisual: true, showProgress: true, showEyebrow: true,
    visualCycle: ['wallet-setup', 'signer-list', 'pending-tx'],
    transitions: ['from-right', 'fade'], hookFrames: 123, beatFrames: 154, endFrames: 116, overlap: 10,
  },
  governance: {
    id: 'governance', status: 'Briefing notes',
    showHookVisual: true, showProgress: false, showEyebrow: true,
    visualCycle: ['governance-ballot', 'stake-certificate', 'pending-tx'],
    transitions: ['fade'], hookFrames: 150, beatFrames: 162, endFrames: 122, overlap: 16,
  },
  'mcp-agent': {
    id: 'mcp-agent', status: 'MCP workbench',
    showHookVisual: true, showProgress: false, showEyebrow: true,
    visualCycle: ['mcp-connect', 'agent-consent', 'mcp-connect'],
    transitions: ['cut', 'fade', 'cut'], hookFrames: 128, beatFrames: 154, endFrames: 116, overlap: 8,
  },
  onboarding: {
    id: 'onboarding', status: 'Field guide',
    showHookVisual: false, showProgress: true, showEyebrow: true,
    visualCycle: ['wallet-setup', 'invite-link', 'pending-tx'],
    transitions: ['from-bottom'], hookFrames: 130, beatFrames: 153, endFrames: 119, overlap: 12,
  },
};

export const getCampaignStyle = (campaign: CampaignDefinition): Preset => {
  const preset = multisigPresets[campaign.preset];
  if (!preset) throw new Error(`Unknown preset "${campaign.preset}" for ${campaign.slug}`);
  return {...preset, ...campaign.features, masthead: campaign.masthead, beatFrames: campaign.beatFrames ?? preset.beatFrames};
};

// Each boundary has a single source of truth for both TransitionSeries and
// composition/audio duration. Hard cuts are adjacent sequences, with no overlap.
export const getCampaignTimeline = (campaign: CampaignDefinition) => {
  const {hookFrames, beatFrames, endFrames, transitions, overlap} = getCampaignStyle(campaign);
  const boundaries = Array.from({length: campaign.copy.beats.length + 1}, (_, i) => {
    const kind = transitions[i % transitions.length];
    return {kind, frames: kind === 'cut' ? 0 : overlap};
  });
  const duration = hookFrames + campaign.copy.beats.length * beatFrames + endFrames
    - boundaries.reduce((sum, transition) => sum + transition.frames, 0);
  return {hookFrames, beatFrames, endFrames, boundaries, duration};
};
