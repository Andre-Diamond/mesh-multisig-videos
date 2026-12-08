import React from 'react';
import {BodyScaffold, HookScaffold, MeshEndCard, ProgressFooter} from '../components/ScenePrimitives';
import {getCampaignStyle} from './presets';
import type {CampaignDefinition} from './types';
import {CampaignVisual} from './visuals';

type Props = {campaign: CampaignDefinition};

export const CampaignHook: React.FC<Props> = ({campaign}) => {
  const style = getCampaignStyle(campaign);
  const {copy, hookVisual} = campaign;
  const first = copy.beats[0];
  const beat = hookVisual ? {...first, visual: hookVisual} : first;
  const kind = beat.visual?.kind ?? style.visualCycle[0];
  return <HookScaffold direction={style} eyebrow={style.showEyebrow ? copy.eyebrow : undefined}
    headline={copy.hook} support={copy.support}
    visual={style.showHookVisual ? <CampaignVisual kind={kind} beat={beat}/> : undefined}/>;
};

export const CampaignBeatScene: React.FC<Props & {index: number}> = ({campaign, index}) => {
  const style = getCampaignStyle(campaign);
  const {beats} = campaign.copy;
  const beat = beats[index];
  const kind = beat.visual?.kind ?? style.visualCycle[index % style.visualCycle.length];
  // The field guide already has a rolling step number; use the subject here.
  const eyebrow = beat.metric ?? (style.id === 'onboarding' ? campaign.copy.eyebrow : `Step ${index + 1}`);
  return <BodyScaffold direction={style} index={index} headline={beat.label} support={beat.detail}
    eyebrow={style.showEyebrow ? eyebrow : undefined}
    visual={<CampaignVisual kind={kind} beat={beat}/>}
    footer={style.showProgress
      ? <ProgressFooter index={index} total={beats.length} status={style.status}/>
      : undefined}/>;
};

export const CampaignEndCard: React.FC<Props> = ({campaign}) => {
  const style = getCampaignStyle(campaign);
  return <MeshEndCard ctaLabel={campaign.copy.cta} ctaPath={campaign.copy.ctaPath} direction={style}/>;
};
