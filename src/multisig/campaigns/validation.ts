import type {CampaignDefinition, CampaignVisualKind} from './types';
import {visualKinds} from './visuals';

const kindSet = new Set<CampaignVisualKind>(visualKinds);

export const validateCampaigns = (campaigns: CampaignDefinition[]) => {
  const identities = new Set<string>();

  campaigns.forEach((campaign) => {
    const identity = `${campaign.number}-${campaign.slug}`;
    if (identities.has(identity)) {
      throw new Error(`Duplicate multisig campaign: ${identity}`);
    }
    identities.add(identity);

    if (!/^\d{2}$/.test(campaign.number)) {
      throw new Error(`${identity} number must be two digits`);
    }

    if (!campaign.audio.trim()) {
      throw new Error(`${identity} is missing an audio bed filename`);
    }

    const {copy} = campaign;
    if (copy.beats.length < 2 || copy.beats.length > 5) {
      throw new Error(`${identity} must contain between 2 and 5 beats`);
    }

    if (!copy.eyebrow.trim() || !copy.hook.trim() || !copy.support.trim() || !copy.cta.trim()) {
      throw new Error(`${identity} contains empty campaign copy`);
    }

    copy.beats.forEach((beat, index) => {
      if (!beat.label.trim() || !beat.detail.trim()) {
        throw new Error(`${identity} beat ${index + 1} contains empty copy`);
      }
      if (beat.visual?.kind && !kindSet.has(beat.visual.kind)) {
        throw new Error(`${identity} beat ${index + 1} references an unknown visual`);
      }
    });
  });

  return campaigns;
};
