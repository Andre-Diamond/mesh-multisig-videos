import type {CampaignDefinition, CampaignVisual, CampaignVisualKind} from './types';
import {visualKinds} from './visuals';
import {getCampaignStyle} from './presets';

const kindSet = new Set<CampaignVisualKind>(visualKinds);

const checkVisual = (where: string, visual?: CampaignVisual) => {
  if (visual?.kind && !kindSet.has(visual.kind)) throw new Error(`${where}: unknown visual "${visual.kind}"`);
  const q = visual?.quorum;
  if (q && (!Number.isInteger(q.signed) || !Number.isInteger(q.total) || q.total < 1 || q.signed < 0)) {
    throw new Error(`${where}: quorum must give collected signatures and a positive threshold`);
  }
};

export const validateCampaigns = <T extends CampaignDefinition>(campaigns: T[]): T[] => {
  const identities = new Set<string>();

  campaigns.forEach((campaign) => {
    const identity = `${campaign.number}-${campaign.slug}`;
    if (identities.has(campaign.number)) {
      throw new Error(`Duplicate campaign number: ${identity}`);
    }
    identities.add(campaign.number);

    if (!/^\d{2}$/.test(campaign.number)) {
      throw new Error(`${identity} number must be two digits`);
    }

    if (!campaign.audio.trim()) {
      throw new Error(`${identity} is missing an audio bed filename`);
    }

    const style = getCampaignStyle(campaign);
    if (![style.hookFrames, style.beatFrames, style.endFrames].every(n => Number.isInteger(n) && n > style.overlap * 2)) {
      throw new Error(`${identity}: scene lengths must leave room for their transitions`);
    }
    checkVisual(`${identity} hook`, campaign.hookVisual);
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
      checkVisual(`${identity} beat ${index + 1}`, beat.visual);
    });
  });

  return campaigns;
};
