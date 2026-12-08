import React from 'react';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {wipe} from '@remotion/transitions/wipe';
import {AbsoluteFill} from 'remotion';
import {BedAudio} from '../../shared/BedAudio';
import {CampaignBeatScene, CampaignEndCard, CampaignHook} from './CampaignScenes';
import {getCampaignTimeline} from './presets';
import type {CampaignDefinition} from './types';

export const CampaignVideo: React.FC<{campaign: CampaignDefinition}> = ({campaign}) => {
  const copy = campaign.copy;
  const {hookFrames, beatFrames, endFrames, boundaries, duration} = getCampaignTimeline(campaign);
  const transitionAt = (index: number) => {
    const {kind, frames} = boundaries[index];
    if (kind === 'cut') return null;
    const timing = linearTiming({durationInFrames: frames});
    return kind === 'fade'
      ? <TransitionSeries.Transition presentation={fade()} timing={timing} />
      : <TransitionSeries.Transition presentation={wipe({direction: kind})} timing={timing} />;
  };

  return (
    <AbsoluteFill>
      <BedAudio file={campaign.audio} durationInFrames={duration} peak={0.55} />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={hookFrames} name={copy.hook}>
          <CampaignHook campaign={campaign} />
        </TransitionSeries.Sequence>
        {copy.beats.map((beat, index) => (
          <React.Fragment key={`${campaign.slug}-${beat.label}`}>
            {transitionAt(index)}
            <TransitionSeries.Sequence durationInFrames={beatFrames} name={beat.label}>
              <CampaignBeatScene campaign={campaign} index={index} />
            </TransitionSeries.Sequence>
          </React.Fragment>
        ))}
        {transitionAt(copy.beats.length)}
        <TransitionSeries.Sequence durationInFrames={endFrames} name="Call to action">
          <CampaignEndCard campaign={campaign} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
