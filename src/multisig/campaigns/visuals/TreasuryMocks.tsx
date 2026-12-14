import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Glyph, Label, Stage, text, theme, Title, type MockProps} from './MockStage';

const Metric: React.FC<{label: string; value: string}> = ({label, value}) => (
  <div style={{display: 'flex', justifyContent: 'space-between', gap: 16}}>
    <Label color={theme.muted}>{label}</Label>
    <strong style={{fontSize: text.label, fontVariantNumeric: 'tabular-nums'}}>{value}</strong>
  </div>
);

export const PoolDelegation: React.FC<MockProps> = ({beat}) => {
  const visual = beat?.visual;
  const phase = visual?.phase ?? 'first';
  const pool = visual?.badge ?? 'Cedar Pool';
  const [ticker = 'CEDAR', liveStake = '₳ 12.4M', saturation = '42%', margin = '2.1%'] = visual?.rows ?? [];
  const frame = useCurrentFrame();
  const choosing = phase === 'first';
  const drafting = phase === 'second';

  if (choosing) {
    return <Stage name="Select Stake Pool">
      <Label color={theme.muted}>Select Stake Pool</Label>
      <div style={{
        marginTop: 18, padding: '22px 24px', borderRadius: 18, background: theme.glass,
        border: `3px solid ${theme.ink}`,
      }}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <span aria-hidden style={{
            width: 36, height: 36, flexShrink: 0, border: `3px solid ${theme.ink}`,
            borderRadius: '50%', display: 'grid', placeItems: 'center',
          }}>
            <span style={{
              width: 18, height: 18, borderRadius: '50%', background: theme.ink,
              opacity: frame >= 16 ? 1 : 0,
            }}/>
          </span>
          <div style={{flex: 1, minWidth: 0}}>
            <Title>{pool}</Title>
          </div>
          <strong style={{
            borderRadius: 8, padding: '7px 12px', font: `bold ${text.label} monospace`,
            background: theme.bg, color: theme.ink, border: `2px solid ${theme.glassBorder}`,
          }}>{ticker}</strong>
        </div>
        <div style={{display: 'grid', gap: 10, marginTop: 20, paddingTop: 16, borderTop: `2px solid ${theme.glassBorder}`}}>
          <Metric label="Live Stake" value={liveStake}/>
          <Metric label="Saturation" value={saturation}/>
          <Metric label="Margin" value={margin}/>
        </div>
      </div>
    </Stage>;
  }

  if (drafting) {
    return <Stage name="Staking Actions">
      <Label color={theme.muted}>Staking Info</Label>
      <Title style={{marginTop: 10}}>Status</Title>
      <div style={{
        marginTop: 14, display: 'inline-flex', alignSelf: 'flex-start',
        padding: '8px 14px', borderRadius: 999, fontWeight: 800, fontSize: text.label,
        color: theme.amber, border: `2px solid ${theme.amber}`,
      }}>Inactive</div>
      <div style={{marginTop: 22, paddingTop: 18, borderTop: `2px solid ${theme.glassBorder}`}}>
        <Label color={theme.muted}>Selected pool</Label>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 8}}>
          <Title>{pool}</Title>
          <strong style={{
            borderRadius: 8, padding: '6px 10px', font: `bold ${text.label} monospace`,
            background: theme.bg, border: `2px solid ${theme.glassBorder}`,
          }}>{ticker}</strong>
        </div>
      </div>
      <div style={{
        marginTop: 24, padding: '18px 22px', borderRadius: 16, textAlign: 'center',
        background: theme.ink, color: theme.bg, fontWeight: 800, fontSize: text.body,
      }}>Register &amp; delegate</div>
      <div style={{marginTop: 14}}>
        <Label color={theme.muted}>No DRep yet? Uses Auto-Abstain.</Label>
      </div>
    </Stage>;
  }

  return <Stage name="Pending stake proposal">
    <Label color={theme.amber}>Not submitted</Label>
    <Title style={{marginTop: 10}}>Register &amp; delegate</Title>
    <div style={{
      marginTop: 22, padding: '20px 22px', borderRadius: 16, background: theme.glass,
      border: `2px solid ${theme.glassBorder}`,
    }}>
      <Label color={theme.muted}>Selected pool</Label>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 8}}>
        <Title>{pool}</Title>
        <strong style={{
          borderRadius: 8, padding: '6px 10px', font: `bold ${text.label} monospace`,
          background: theme.bg, border: `2px solid ${theme.glassBorder}`,
        }}>{ticker}</strong>
      </div>
    </div>
    <div style={{marginTop: 16}}><Label color={theme.muted}>Awaiting co-signers</Label></div>
  </Stage>;
};

export const TreasuryChat: React.FC<MockProps> = ({beat}) => {
  const visual = beat?.visual;
  const phase = visual?.phase ?? 'first';
  const [question = 'How much is in unlocked outputs?', reserved = '20 ada', free = '80 ada'] = visual?.rows ?? [];
  const asking = phase === 'first';

  return <Stage name="Read-only treasury chat">
    <div style={{display: 'flex', alignItems: 'center', gap: 15, color: theme.muted}}>
      <Glyph name="wallet"/><Label>{visual?.badge ?? 'Workshop treasury'}</Label>
    </div>
    {phase === 'second' ? (
      // The excluded amount illustrates the pending inputs, not a field in the
      // free-UTxO response. That read returns only the remaining outputs.
      <div style={{marginTop: 24, padding: '20px 24px', border: `2px dashed ${theme.mutedDim}`, borderRadius: 16}}>
        <Label color={theme.muted}>Example pending inputs</Label>
        <Title style={{marginBlock: 10}}>{reserved}</Title>
        <Label>Excluded from unlocked outputs</Label>
      </div>
    ) : (
      <div style={{
        marginTop: 24, marginLeft: asking ? '9%' : 0, marginRight: asking ? 0 : '7%',
        padding: '20px 25px', background: asking ? theme.glass : theme.bg,
        border: `2px solid ${theme.glassBorder}`,
        borderRadius: asking ? '22px 22px 3px 22px' : '22px 22px 22px 3px',
      }}>
        <Label color={theme.muted}>{asking ? 'You · wallets:read' : 'Assistant · example reply'}</Label>
        <Title style={{marginTop: 12, fontSize: text.body, lineHeight: 1.15}}>
          {asking ? question : <>{free} in unlocked outputs, before fees.</>}
        </Title>
      </div>
    )}
  </Stage>;
};

const ExposureRow: React.FC<{label: string; value: string; atRisk?: boolean}> = ({label, value, atRisk}) => (
  <div style={{
    display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '6px 16px',
    borderLeft: `5px solid ${atRisk ? theme.amber : theme.mutedDim}`, padding: '14px 20px',
    background: theme.glass, borderRadius: '0 12px 12px 0',
  }}>
    <Label color={atRisk ? theme.amber : theme.muted}>{label}</Label>
    <strong style={{fontSize: text.body, fontVariantNumeric: 'tabular-nums'}}>{value}</strong>
  </div>
);

export const ScriptCollateral: React.FC<MockProps> = ({beat}) => {
  const visual = beat?.visual;
  const phase = visual?.phase ?? 'first';
  const [payment = '12 ada', maxCollateral = '5 ada', signer = 'Alice'] = visual?.rows ?? [];

  return <Stage name="Plutus script spend review">
    <Label color={theme.muted}>Preprod example · Plutus spend</Label>
    <Title style={{marginTop: 10}}>{visual?.badge ?? 'Script spend'}</Title>
    <div style={{display: 'grid', gap: 12, marginTop: 22}}>
      {phase !== 'second' && <ExposureRow label="Recipient payment" value={payment}/>}
      {phase === 'second' && <>
        <Label color={theme.muted}>Separate ada-only collateral input</Label>
        <ExposureRow label="Signer / owner" value={signer}/>
      </>}
      {phase !== 'first' && <ExposureRow label="Maximum collateral at risk" value={maxCollateral} atRisk/>}
      {phase === 'result' && <Label color={theme.amber}>At risk if script validation fails on-chain.</Label>}
    </div>
  </Stage>;
};
