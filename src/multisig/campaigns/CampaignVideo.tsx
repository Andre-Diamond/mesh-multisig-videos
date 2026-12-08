import React from 'react';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {wipe} from '@remotion/transitions/wipe';
import {AbsoluteFill} from 'remotion';
import {BedAudio} from '../../shared/BedAudio';
import {CampaignBeatScene, CampaignEndCard, CampaignHook} from './CampaignScenes';
import type {CampaignDefinition, CampaignVisualKind} from './types';

const END_FRAMES = 192;
const TRANSITION_FRAMES = 12;
const DEFAULT_BEAT_FRAMES = 140;
const DEFAULT_HOOK_FRAMES = 150;

const FALLBACK_VISUALS: CampaignVisualKind[] = [
  'hero-mark',
  'threshold-ring',
  'signer-list',
  'pending-tx',
  'governance-ballot',
  'mcp-connect',
];

const TRANSITIONS = ['fade', 'from-bottom', 'from-left'] as const;

export const getCampaignDuration = (campaign: CampaignDefinition) => {
  const hookFrames = campaign.hookLayout === 'split' ? 166 : DEFAULT_HOOK_FRAMES;
  const beatFrames = campaign.beatFrames ?? DEFAULT_BEAT_FRAMES;
  const beatCount = campaign.copy.beats.length;
  return hookFrames + beatCount * beatFrames + END_FRAMES - (beatCount + 1) * TRANSITION_FRAMES;
};

export const CampaignVideo: React.FC<{campaign: CampaignDefinition}> = ({campaign}) => {
  const copy = campaign.copy;
  const hookFrames = campaign.hookLayout === 'split' ? 166 : DEFAULT_HOOK_FRAMES;
  const beatFrames = campaign.beatFrames ?? DEFAULT_BEAT_FRAMES;
  const duration = getCampaignDuration(campaign);

  return (
    <AbsoluteFill>
      <BedAudio file={campaign.audio} durationInFrames={duration} peak={0.55} />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={hookFrames} name={copy.hook}>
          <CampaignHook copy={copy} layout={campaign.hookLayout ?? 'center'} />
        </TransitionSeries.Sequence>
        {copy.beats.map((beat, index) => {
          const transition = TRANSITIONS[index % TRANSITIONS.length];
          return (
            <React.Fragment key={`${campaign.slug}-${beat.label}`}>
              {transition === 'fade' ? (
                <TransitionSeries.Transition
                  presentation={fade()}
                  timing={linearTiming({durationInFrames: TRANSITION_FRAMES})}
                />
              ) : (
                <TransitionSeries.Transition
                  presentation={wipe({direction: transition})}
                  timing={linearTiming({durationInFrames: TRANSITION_FRAMES})}
                />
              )}
              <TransitionSeries.Sequence durationInFrames={beatFrames} name={beat.label}>
                <CampaignBeatScene
                  beat={beat}
                  index={index}
                  total={copy.beats.length}
                  fallbackVisual={FALLBACK_VISUALS[index % FALLBACK_VISUALS.length]}
                  status={campaign.category === 'onboarding' ? 'Getting started' : 'On track'}
                />
              </TransitionSeries.Sequence>
            </React.Fragment>
          );
        })}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({durationInFrames: TRANSITION_FRAMES})}
        />
        <TransitionSeries.Sequence durationInFrames={END_FRAMES} name="Call to action">
          <CampaignEndCard cta={copy.cta} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
