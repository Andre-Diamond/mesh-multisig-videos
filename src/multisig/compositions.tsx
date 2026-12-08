import React from 'react';
import {Composition, Folder} from 'remotion';
import {multisigCampaigns} from './campaigns/campaigns';
import {CampaignVideo, getCampaignDuration} from './campaigns/CampaignVideo';
import {CampaignBeatScene, CampaignEndCard, CampaignHook} from './campaigns/CampaignScenes';

const format = {fps: 30, width: 1080, height: 1920} as const;

const template = multisigCampaigns[0];
const templateCopy = template.copy;
const templateBeat = templateCopy.beats[0];

const TemplateHook: React.FC = () => (
  <CampaignHook copy={templateCopy} layout={template.hookLayout ?? 'center'} />
);

const TemplateBeat: React.FC = () => (
  <CampaignBeatScene
    beat={templateBeat}
    index={0}
    total={templateCopy.beats.length}
    fallbackVisual={templateBeat.visual?.kind ?? 'hero-mark'}
  />
);

const TemplateEnd: React.FC = () => <CampaignEndCard cta={templateCopy.cta} />;

export const MultisigCompositions: React.FC = () => (
  <Folder name="Multisig">
    <Folder name="Campaigns">
      {multisigCampaigns.map((campaign) => {
        const Video: React.FC = () => <CampaignVideo campaign={campaign} />;
        Video.displayName = `Multisig-${campaign.number}-${campaign.slug}`;
        return (
          <Composition
            key={campaign.slug}
            id={`Multisig-${campaign.number}-${campaign.slug}`}
            component={Video}
            durationInFrames={getCampaignDuration(campaign)}
            {...format}
          />
        );
      })}
    </Folder>
    <Folder name="Scenes-ProductIntro">
      <Composition id="Multisig-Scene-Hook" component={TemplateHook} durationInFrames={166} {...format} />
      <Composition id="Multisig-Scene-Beat" component={TemplateBeat} durationInFrames={140} {...format} />
      <Composition id="Multisig-Scene-End" component={TemplateEnd} durationInFrames={192} {...format} />
    </Folder>
  </Folder>
);
