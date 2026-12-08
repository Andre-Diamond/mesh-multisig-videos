import React from 'react';
import {Glyph, Label, Stage, text, theme, Title, type MockProps} from './MockStage';

const spread: React.CSSProperties = {
  display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '8px 20px',
};
const inline: React.CSSProperties = {display: 'flex', alignItems: 'center', gap: 14};

export const DocumentRecord: React.FC<MockProps> = ({beat}) => {
  const visual = beat?.visual;
  const phase = visual?.phase ?? 'first';
  const [version, line, status] = visual?.rows ?? [];
  const title = visual?.badge ?? 'Agreement';

  // The verifier shows proof metadata. It doesn't display the document, even
  // when a visitor supplies the optional original file for a local hash check.
  if (phase === 'result') {
    return <Stage name="Public sign-off proof" style={{
      borderRadius: 16, border: `6px double ${theme.glassBorder}`,
    }}>
      <div style={{...spread, color: theme.muted}}>
        <Label>Original proof</Label><Label>/verify</Label>
      </div>
      <Title style={{margin: '18px 0 12px'}}>{title}</Title>
      <div style={spread}>
        {version && <Label>{version}</Label>}
        {status && <Label>{status}</Label>}
      </div>
      <div style={{...inline, marginTop: 22, paddingTop: 20, color: theme.emerald, borderTop: `3px double ${theme.glassBorder}`}}>
        <Glyph name="check"/><Label>Signatures match this version</Label>
      </div>
    </Stage>;
  }

  const revised = phase === 'second';
  return <Stage name={revised ? 'Revised agreement sheet' : 'Original agreement sheet'} style={{
    borderRadius: '6px 24px 24px 6px', borderLeft: `6px solid ${theme.mutedDim}`,
  }}>
    <div style={spread}>
      <Label color={theme.muted}>{revised ? 'Revised document' : 'Document sign-off'}</Label>
      {version && <Label>{version}</Label>}
    </div>
    <Title style={{margin: '20px 0'}}>{title}</Title>
    {line && <div style={{
      fontSize: text.body, padding: '15px 20px', borderLeft: `4px solid ${revised ? theme.ink : theme.glassBorder}`,
      background: revised ? theme.glass : 'transparent', borderBlock: `1px solid ${theme.glassBorder}`,
    }}>{line}</div>}
    {status && <div style={{...inline, marginTop: 20, color: revised ? theme.amber : theme.emerald}}>
      <Glyph name="pen" size={35}/><Label>{status}</Label>
    </div>}
  </Stage>;
};

export const TaskPayout: React.FC<MockProps> = ({beat}) => {
  const visual = beat?.visual;
  const phase = visual?.phase ?? 'first';
  // In the preview phase the two job slots are recipient labels; use them
  // verbatim rather than trying to infer a recipient from a task description.
  const [jobA, payoutA, jobB, payoutB] = visual?.rows ?? [];
  const entries = [[jobA, payoutA], [jobB, payoutB]] as const;
  const board = phase === 'first';
  return <Stage name={board ? 'Selected Done tasks' : phase === 'second' ? 'Payout recipient preview' : 'Pending task payout'}>
    <Label color={theme.muted}>{visual?.badge ?? 'Project board'}</Label>
    <Title style={{margin: '12px 0 22px'}}>
      {board ? 'Done · 2 selected' : phase === 'second' ? 'Review payout' : 'Awaiting signatures'}
    </Title>
    {phase === 'result' ? <>
      <div style={{...inline, paddingBlock: 18, borderBlock: `2px dashed ${theme.glassBorder}`}}>
        <Glyph name="link"/><Label>Payout for 2 tasks</Label>
      </div>
      <div style={{marginTop: 18}}><Label color={theme.amber}>0 signatures collected</Label></div>
    </> : <>
      {!board && <Label color={theme.muted}>Recipients</Label>}
      <div style={{display: 'grid', gap: board ? 12 : 0, marginTop: board ? 0 : 6}}>
        {entries.map(([name, payout], i) => <div key={i} style={{
          display: 'grid', gridTemplateColumns: board ? 'auto minmax(0, 1fr) fit-content(40%)' : 'minmax(0, 1fr) fit-content(40%)',
          alignItems: 'center', columnGap: 16, padding: board ? '16px 18px' : '17px 0',
          background: board ? theme.glass : undefined,
          borderRadius: board ? 12 : 0, borderTop: board ? undefined : `2px solid ${theme.glassBorder}`,
        }}>
          {board && <span style={{background: theme.ink, color: theme.bg, borderRadius: 7, padding: 5}}>
            <Glyph name="check" size={31}/>
          </span>}
          <strong style={{fontSize: text.body}}>{name}</strong>
          <span style={{fontSize: text.body, fontWeight: 740, textAlign: 'right', fontVariantNumeric: 'tabular-nums'}}>{payout}</span>
        </div>)}
      </div>
    </>}
  </Stage>;
};

// The highlighted marker is the transaction explored in the next two phases.
// Its neighbors are illustrative; the rail doesn't imply a live record count.
const TimelineRail: React.FC = () => (
  <svg aria-hidden="true" width="100%" height="44" viewBox="0 0 600 44" preserveAspectRatio="none" style={{display: 'block'}}>
    <path d="M0 22H600" fill="none" stroke={theme.mutedDim} strokeWidth="3"/>
    {[72, 300, 528].map((x) => <circle key={x} cx={x} cy={22} r={x === 300 ? 13 : 7}
      fill={x === 300 ? theme.white : theme.surface} stroke={x === 300 ? theme.white : theme.mutedDim} strokeWidth="4"/>)}
  </svg>
);

export const TokenFlow: React.FC<MockProps> = ({beat}) => {
  const visual = beat?.visual;
  const phase = visual?.phase ?? 'first';
  const [from, to, amount] = visual?.rows ?? [];
  return <Stage name="Illustrative preprod token-flow timeline" style={{
    backgroundImage: `radial-gradient(circle, ${theme.glassBorder} 1.5px, transparent 2px)`, backgroundSize: '28px 28px',
  }}>
    <Label color={theme.muted}>Illustrative preprod · Not live</Label>
    <Title style={{margin: '14px 0 20px'}}>{visual?.badge ?? 'Example transaction'}</Title>
    {phase === 'first' ? <>
      <TimelineRail/>
      <div style={{textAlign: 'center', marginTop: 8}}><Label>Selected transaction</Label></div>
    </> : phase === 'second' ? <div style={{
      display: 'grid', gridTemplateColumns: '38px auto minmax(0, 1fr)', alignItems: 'center', columnGap: 16, rowGap: 18,
    }}>
      <svg aria-hidden="true" width="38" height="100%" viewBox="0 0 38 100" preserveAspectRatio="none"
        style={{gridRow: '1 / span 2', minHeight: 100}}>
        <circle cx="19" cy="14" r="8" fill={theme.muted}/>
        <path d="M19 24V82m-10-10 10 10 10-10" fill="none" stroke={theme.ink} strokeWidth="5"/>
        <path d="M8 92H30" stroke={theme.ink} strokeWidth="5"/>
      </svg>
      <Label color={theme.muted}>From</Label><strong style={{fontSize: text.body}}>{from}</strong>
      <Label color={theme.muted}>To</Label><strong style={{fontSize: text.body}}>{to}</strong>
    </div> : <div style={{borderLeft: `6px solid ${theme.mutedDim}`, paddingLeft: 22}}>
      <Label color={theme.muted}>Asset amount</Label>
      <div style={{fontSize: text.display, fontWeight: 800, lineHeight: 1.05, marginBlock: 9, color: theme.white}}>{amount}</div>
      {to && <Label>To {to}</Label>}
    </div>}
  </Stage>;
};
