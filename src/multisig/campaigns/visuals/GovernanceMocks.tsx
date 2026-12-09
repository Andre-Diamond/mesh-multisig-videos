import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Glyph, Label, Stage, text, theme, Title, type MockProps} from './MockStage';

const choices = ['Yes', 'No', 'Abstain'] as const;

export const GovernanceBallot: React.FC<MockProps> = ({beat}) => {
  const visual = beat?.visual;
  const frame = useCurrentFrame();
  return (
    <Stage name="Governance voting paper">
      <div style={{display: 'flex', alignItems: 'center', gap: 18, color: theme.muted}}>
        <Glyph name="ballot" size={48}/><Label>{visual?.rows?.[0] ?? 'Governance action'}</Label>
      </div>
      <Title style={{marginTop: 24}}>{visual?.badge ?? 'DRep ballot'}</Title>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '2cqw', marginTop: 28}}>
        {choices.map((choice) => {
          // Leave a reading beat before marking the authored choice on the paper.
          const selected = choice === visual?.vote && frame >= 24;
          return (
            <div key={choice} style={{
              borderRadius: 16, padding: '22px 4px', border: `3px solid ${selected ? theme.ink : theme.glassBorder}`,
              background: selected ? theme.glass : theme.bg, color: selected ? theme.white : theme.muted,
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, fontWeight: 750, fontSize: text.body,
            }}>
              <span style={{display: 'grid', placeItems: 'center', width: 38, height: 38,
                border: `3px solid ${selected ? theme.ink : theme.mutedDim}`, borderRadius: '50%'}}>
                {selected && <Glyph name="check" size={29}/>}
              </span>
              {choice}
            </div>
          );
        })}
      </div>
    </Stage>
  );
};

export const StakeCertificate: React.FC<MockProps> = ({beat}) => {
  const visual = beat?.visual;
  return (
    <Stage name="Cardano certificate draft">
      <div style={{position: 'absolute', inset: 12, border: `2px solid ${theme.glassBorder}`, borderRadius: 14, pointerEvents: 'none'}}/>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 18, color: theme.muted}}>
        <Label>Certificate draft</Label>
        <svg aria-hidden="true" viewBox="0 0 64 64" width="70" height="70" fill="none" stroke="currentColor">
          <path d="m32 3 7 4 8 1 4 7 6 6-1 8 2 8-5 7-3 7-8 2-7 5-8-3-8-1-4-7-6-5 1-9-2-8 5-6 3-8 8-2Z" strokeWidth="2"/>
          <circle cx="32" cy="31" r="18" strokeWidth="2"/>
          <path d="m21 33 11-13 11 13-11 9Zm0 0 11 2 11-2" strokeWidth="2.5"/>
        </svg>
      </div>
      <Title style={{fontSize: text.display, fontWeight: 700, marginTop: 10}}>
        {visual?.badge ?? 'Cardano certificate'}
      </Title>
      <div style={{marginTop: 24, borderTop: `3px double ${theme.glassBorder}`, paddingTop: 20}}>
        <Label color={theme.muted}>{visual?.rows?.[0] ?? 'Mesh Multisig wallet'}</Label>
        {visual?.rows?.[1] && <strong style={{display: 'block', marginTop: 6, fontSize: text.body}}>{visual.rows[1]}</strong>}
      </div>
    </Stage>
  );
};
