import React from 'react';
import {Composition, Folder} from 'remotion';
import {z} from 'zod';
import {multisigCampaigns} from './campaigns/campaigns';
import {CampaignVideo} from './campaigns/CampaignVideo';
import {CampaignBeatScene, CampaignEndCard, CampaignHook} from './campaigns/CampaignScenes';
import {getCampaignStyle, getCampaignTimeline} from './campaigns/presets';
import {presetPreviewCampaigns} from './campaigns/previewCampaigns';
import {validateCampaigns} from './campaigns/validation';
import type {CampaignDefinition, SceneFeatures} from './campaigns/types';

const format = {fps: 30, width: 1080, height: 1920} as const;

const template = multisigCampaigns[0];
const templateTimeline = getCampaignTimeline(template);
const previews = validateCampaigns(presetPreviewCampaigns);

const TemplateHook: React.FC = () => (
  <CampaignHook campaign={template} />
);

const TemplateBeat: React.FC = () => (
  <CampaignBeatScene campaign={template} index={0} />
);

const TemplateEnd: React.FC = () => <CampaignEndCard campaign={template} />;

const featureControls = z.object({
  showHookVisual: z.boolean().describe('Show the opening illustration or product mockup'),
  showProgress: z.boolean().describe('Show the step counter and progress bar on body scenes'),
  showEyebrow: z.boolean().describe('Show the small heading above the main headline'),
});

const registerVideo = (campaign: CampaignDefinition, id: string, outName?: string) => {
  const {showHookVisual, showProgress, showEyebrow} = getCampaignStyle(campaign);
  const Video: React.FC<SceneFeatures> = features => <CampaignVideo campaign={{...campaign, features}}/>;
  Video.displayName = id;
  return <Composition key={id} id={id} component={Video} schema={featureControls}
    calculateMetadata={outName ? () => ({defaultOutName: outName}) : undefined}
    defaultProps={{showHookVisual, showProgress, showEyebrow}}
    durationInFrames={getCampaignTimeline(campaign).duration} {...format}/>;
};

const campaignVideos = multisigCampaigns.map(c => registerVideo(c, c.id, c.outName));
const stylePreviews = previews.map(c => registerVideo(c, `Style-${c.number}-${c.slug}`));

export const MultisigCompositions: React.FC = () => (
  <Folder name="Multisig">
    <Folder name="Campaigns">
      {campaignVideos}
    </Folder>
    <Folder name="Style-Previews">
      {stylePreviews}
    </Folder>
    <Folder name={`Scenes-${template.slug}`}>
      <Composition id="Multisig-Scene-Hook" component={TemplateHook} durationInFrames={templateTimeline.hookFrames} {...format} />
      <Composition id="Multisig-Scene-Beat" component={TemplateBeat} durationInFrames={templateTimeline.beatFrames} {...format} />
      <Composition id="Multisig-Scene-End" component={TemplateEnd} durationInFrames={templateTimeline.endFrames} {...format} />
    </Folder>
  </Folder>
);
