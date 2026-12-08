import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Glyph, Label, Stage, text, theme, Title, type MockProps} from './MockStage';

export const PoolDelegation: React.FC<MockProps> = ({beat}) => {
  const visual = beat?.visual;
  const phase = visual?.phase ?? 'first';
  const pool = visual?.badge ?? 'Cedar Pool';
  const ticker = visual?.rows?.[0] ?? 'CEDAR';
  const frame = useCurrentFrame();
  const choosing = phase === 'first';
  const reviewing = phase === 'result';

  return <Stage name={choosing ? 'Stake pool chooser' : 'Delegation certificate'}>
    <Label color={theme.muted}>{choosing ? 'Choose a stake pool' : reviewing ? 'Certificate review' : 'Certificate draft'}</Label>
    {!choosing && <Title style={{marginTop: 10}}>Stake delegation</Title>}
    <div style={{
      display: 'flex', alignItems: 'center', gap: 20, marginBlock: 22,
      background: choosing ? theme.glass : 'transparent',
      border: choosing ? `3px solid ${theme.mutedDim}` : undefined,
      borderBlock: choosing ? undefined : `3px double ${theme.glassBorder}`,
      borderRadius: choosing ? 18 : 0, padding: choosing ? '22px 24px' : '20px 0',
    }}>
      {choosing && <span aria-hidden style={{
        width: 40, height: 40, flexShrink: 0, border: `3px solid ${theme.ink}`,
        borderRadius: '50%', display: 'grid', placeItems: 'center',
      }}>
        <span style={{width: 22, height: 22, borderRadius: '50%', background: theme.ink, opacity: frame >= 16 ? 1 : 0}}/>
      </span>}
      <div style={{flex: 1, minWidth: 0}}>
        {!choosing && <Label color={theme.muted}>Selected pool</Label>}
        <Title style={{marginTop: choosing ? 0 : 6}}>{pool}</Title>
      </div>
      <strong style={{borderRadius: 8, padding: '7px 12px', font: `bold ${text.label} monospace`,
        background: theme.bg, color: theme.ink, border: `2px solid ${theme.glassBorder}`}}>{ticker}</strong>
    </div>
    <Label color={reviewing ? theme.amber : theme.muted}>{reviewing ? 'Not submitted' : 'No ada is sent to the pool.'}</Label>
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
