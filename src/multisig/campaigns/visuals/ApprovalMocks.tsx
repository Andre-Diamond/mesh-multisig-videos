import React from 'react';
import {useCurrentFrame} from 'remotion';
import {fadeIn} from '../../components/motion';
import {Glyph, Label, Stage, text, theme, Title, type MockProps} from './MockStage';

export const ThresholdRing: React.FC<MockProps> = ({beat}) => {
  const frame = useCurrentFrame();
  const visual = beat?.visual;
  const q = visual?.quorum;
  const ratio = q && q.total > 0 ? Math.min(1, Math.max(0, q.signed / q.total)) : 0;
  const color = ratio >= 1 ? theme.emerald : theme.ink;
  return (
    <Stage name="Signature threshold dial">
      <Label color={theme.muted}>{visual?.badge ?? 'Wallet threshold'}</Label>
      <div style={{marginTop: 16, display: 'flex', alignItems: 'center', gap: 'clamp(20px, 5cqw, 46px)'}}>
        <div style={{
          width: '35%', maxWidth: 250, flexShrink: 0, aspectRatio: '1 / 1', position: 'relative',
          display: 'grid', placeItems: 'center',
        }}>
          <svg aria-hidden="true" viewBox="0 0 120 120" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
            <circle cx="60" cy="60" r="52" stroke={theme.glassBorder} strokeWidth="9" fill="none"/>
            {ratio > 0 && <circle cx="60" cy="60" r="52" pathLength={100} fill="none"
              stroke={color} strokeWidth="9" strokeLinecap="round" transform="rotate(-90 60 60)"
              strokeDasharray={`${ratio * fadeIn(frame, 5, 28) * 100} 100`}/>}
          </svg>
          {q ? <strong style={{fontSize: 'clamp(38px, 7.8cqw, 68px)', letterSpacing: '-.06em', fontVariantNumeric: 'tabular-nums'}}>
            {q.signed}/{q.total}
          </strong> : <Glyph name="lock" size="38%"/>}
        </div>
        <div style={{minWidth: 0}}>
          <Label color={theme.muted}>Required signatures</Label>
          <Title style={{marginTop: 14}}>{visual?.rows?.[0] ?? 'Team approval'}</Title>
          {visual?.rows?.[1] && <div style={{marginTop: 14}}><Label color={color}>{visual.rows[1]}</Label></div>}
        </div>
      </div>
    </Stage>
  );
};

export const PendingTx: React.FC<MockProps> = ({beat}) => {
  const visual = beat?.visual;
  const q = visual?.quorum;
  const value = visual?.vote ?? visual?.amount;
  const complete = q && q.signed >= q.total && q.total > 0;
  return (
    <Stage name="Transaction review slip">
      <Label color={theme.muted}>{visual?.vote ? 'Vote transaction' : 'Transaction review'}</Label>
      <div style={{marginTop: 18}}>
        <Title>{visual?.badge ?? 'Pending transaction'}</Title>
        {value && <div style={{display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 12}}>
          {visual?.vote && <Label color={theme.muted}>Vote</Label>}
          <strong style={{fontSize: text.display, lineHeight: 1, letterSpacing: '-.055em'}}>{value}</strong>
        </div>}
      </div>
      {(visual?.rows?.[0] || q) && <div style={{
        marginTop: 30, paddingTop: 22, borderTop: `3px dashed ${theme.glassBorder}`,
        display: 'flex', flexDirection: 'column', gap: 12,
      }}>
        {visual?.rows?.[0] && <Label color={theme.muted}>{visual.rows[0]}</Label>}
        {q && <div style={{display: 'flex', alignItems: 'center', gap: 12, fontWeight: 740, fontSize: text.body, color: complete ? theme.emerald : theme.amber}}>
          <Glyph name={complete ? 'check' : 'pen'} size={36}/>
          <span>{q.signed} of {q.total} required signatures</span>
        </div>}
      </div>}
    </Stage>
  );
};
