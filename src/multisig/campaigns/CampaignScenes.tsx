import React from 'react';
import {Interactive, useCurrentFrame} from 'remotion';
import {
  BodyScaffold,
  GlassPanel,
  HookScaffold,
  MeshEndCard,
  ProgressFooter,
} from '../components/ScenePrimitives';
import {fadeIn, fadeUp} from '../components/motion';
import {theme} from '../../shared/theme';
import type {CampaignBeat, CampaignCopy, CampaignVisualKind} from './types';
import {CampaignVisual} from './visuals';

const HookPreview: React.FC<{copy: CampaignCopy}> = ({copy}) => {
  const frame = useCurrentFrame();
  return (
    <GlassPanel
      name="Hook preview"
      style={{
        ...fadeUp(frame, 34, 50),
        padding: 24,
        boxShadow: 'none',
      }}
    >
      <div style={{display: 'flex', gap: 12}}>
        {copy.beats.slice(0, 3).map((beat, index) => (
          <Interactive.Div
            key={beat.label}
            name={`Hook preview ${index + 1}`}
            style={{
              flex: 1,
              minHeight: 110,
              padding: '18px 16px',
              borderRadius: 18,
              background: index === 0 ? 'rgba(139,127,240,0.28)' : 'rgba(255,255,255,0.06)',
              border: `1px solid ${theme.glassBorder}`,
              color: theme.white,
              opacity: fadeIn(frame, 42 + index * 10),
              fontSize: 20,
              fontWeight: 700,
              lineHeight: 1.2,
            }}
          >
            <div style={{fontSize: 15, opacity: 0.72}}>0{index + 1}</div>
            <div style={{marginTop: 10}}>{beat.label}</div>
          </Interactive.Div>
        ))}
      </div>
    </GlassPanel>
  );
};

const resolveVisualKind = (beat: CampaignBeat, fallback: CampaignVisualKind): CampaignVisualKind =>
  beat.visual?.kind ?? fallback;

export const CampaignHook: React.FC<{
  copy: CampaignCopy;
  layout?: 'center' | 'split';
}> = ({copy, layout = 'center'}) => (
  <HookScaffold
    eyebrow={copy.eyebrow}
    headline={copy.hook}
    support={copy.support}
    layout={layout}
    visual={layout === 'split' ? <HookPreview copy={copy} /> : undefined}
  />
);

export const CampaignBeatScene: React.FC<{
  beat: CampaignBeat;
  index: number;
  total: number;
  fallbackVisual: CampaignVisualKind;
  status?: string;
}> = ({beat, index, total, fallbackVisual, status = 'On track'}) => (
  <BodyScaffold
    eyebrow={beat.metric ?? `Step ${index + 1} of ${total}`}
    headline={beat.label}
    support={beat.detail}
    visual={<CampaignVisual kind={resolveVisualKind(beat, fallbackVisual)} beat={beat} />}
    footer={<ProgressFooter index={index} total={total} status={status} />}
  />
);

export const CampaignEndCard: React.FC<{cta: string}> = ({cta}) => (
  <MeshEndCard ctaLabel={cta} />
);
