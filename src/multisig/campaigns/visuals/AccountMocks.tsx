import React from 'react';
import {Glyph, Label, Stage, text, theme, Title, type MockProps} from './MockStage';

const row: React.CSSProperties = {display: 'flex', alignItems: 'center', gap: 18};
const spread: React.CSSProperties = {...row, justifyContent: 'space-between'};
const stack: React.CSSProperties = {display: 'grid', gap: 22};

const CheckLabel: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{...row, gap: 12, color: theme.emerald}}>
    <Glyph name="check" size={36}/><Label>{children}</Label>
  </div>
);

const Preference: React.FC<{label: string; on: boolean}> = ({label, on}) => (
  <div style={{...spread, paddingBlock: 18, borderTop: `2px solid ${theme.glassBorder}`}}>
    <Label>{label}</Label>
    <div style={{...row, gap: 12, flexShrink: 0, color: on ? theme.white : theme.muted}}>
      <Label>{on ? 'ON' : 'OFF'}</Label>
      <span aria-hidden style={{display: 'flex', alignItems: 'center', justifyContent: on ? 'flex-end' : 'flex-start',
        width: 68, height: 36, padding: 4, boxSizing: 'border-box', borderRadius: 30,
        background: on ? theme.ink : theme.bg, border: `2px solid ${on ? theme.ink : theme.mutedDim}`}}>
        <i style={{width: 24, height: 24, borderRadius: '50%', background: on ? theme.bg : theme.muted}}/>
      </span>
    </div>
  </div>
);

export const NotificationPrefs: React.FC<MockProps> = ({beat}) => {
  const visual = beat?.visual;
  const phase = visual?.phase ?? 'first';
  const [signer = 'Carol', email = 'carol@example.org'] = visual?.rows ?? [];
  return <Stage name="Signer email preferences" style={stack}>
    <div style={{...row, color: theme.muted}}>
      <Glyph name="mail" size={44}/><Label>Email Notifications</Label>
    </div>
    <div>
      <Title>{visual?.badge ?? 'Workshop treasury'}</Title>
      <div style={{marginTop: 10}}><Label color={theme.muted}>Signer · {signer}</Label></div>
    </div>
    {phase === 'first' && <div style={{...stack, gap: 12, borderRadius: 16, padding: 22, background: theme.glass}}>
      <div style={{...spread, flexWrap: 'wrap'}}>
        <Label color={theme.muted}>Email address</Label><CheckLabel>Verified</CheckLabel>
      </div>
      <strong style={{fontSize: text.body}}>{email}</strong>
    </div>}
    {phase === 'second' && <div>
      <Label color={theme.muted}>Master opt-in</Label>
      <Preference label="Email notifications" on/>
    </div>}
    {phase === 'result' && <div>
      <Preference label="Transaction signatures" on/>
      <Preference label="Signable payloads" on={false}/>
      <CheckLabel>Notification settings saved</CheckLabel>
    </div>}
  </Stage>;
};

// The briefing supplies a frame-driven width; a different preset just shows
// the same record unmarked. The underline follows the finding, not the card.
const finding: React.CSSProperties = {
  paddingBottom: 5, background: 'linear-gradient(currentColor, currentColor) no-repeat left bottom',
  backgroundSize: 'var(--finding-width, 0%) 3px',
};

export const VoteRecord: React.FC<MockProps> = ({beat}) => {
  const visual = beat?.visual;
  const phase = visual?.phase ?? 'first';
  const drep = visual?.badge ?? 'Workshop DRep';
  const [proposal = 'Workshop budget', rationale = 'The proposal lists costs for each session.'] = visual?.rows ?? [];
  const vote = visual?.vote ?? 'Abstain';
  return <Stage name="Public DRep voting record" style={stack}>
    <div style={{...spread, flexWrap: 'wrap', color: theme.muted}}>
      <div style={row}><Glyph name="ballot" size={44}/><Label>DRep Explorer</Label></div>
      <Label>Fictional example</Label>
    </div>
    {phase === 'first' ? <>
      <div style={{...row, gap: 14}}>
        {['All', 'Active', 'Inactive'].map((filter, i) => <span key={filter} style={{padding: '8px 16px', borderRadius: 14,
          fontSize: text.label, background: i === 0 ? theme.ink : theme.glass, color: i === 0 ? theme.bg : theme.muted}}>
          {filter}
        </span>)}
      </div>
      <div style={{...spread, borderTop: `2px solid ${theme.glassBorder}`, paddingTop: 22}}>
        <div style={row}>
          <Glyph name="users" size={50}/><Title><span style={finding}>{drep}</span></Title>
        </div>
        <span aria-hidden style={{fontSize: text.title, color: theme.muted}}>›</span>
      </div>
    </> : <>
      <div><Label color={theme.muted}>Vote History</Label><Title style={{marginTop: 8}}>{drep}</Title></div>
      <div style={{display: 'grid', gap: 8, borderTop: `2px solid ${theme.glassBorder}`, paddingTop: 20}}>
        {visual?.actionType && <Label color={theme.muted}>{visual.actionType}</Label>}
        <div style={{...spread, alignItems: 'baseline'}}>
          <strong style={{fontSize: text.body, flex: 1}}><span style={phase === 'second' ? finding : undefined}>{proposal}</span></strong>
          <span style={{background: theme.glass, border: `2px solid ${theme.glassBorder}`, padding: '7px 16px', borderRadius: 12, fontWeight: 800, fontSize: text.body}}>{vote}</span>
        </div>
      </div>
      {phase === 'result' && <div style={{borderLeft: `4px solid ${theme.muted}`, background: theme.glass, padding: '16px 22px'}}>
        <Label color={theme.muted}><span style={finding}>Published rationale</span></Label>
        <blockquote style={{margin: '10px 0 0', fontSize: text.body, fontWeight: 500}}>
          “{rationale}”
        </blockquote>
      </div>}
    </>}
  </Stage>;
};

const importSteps = {first: 'Source', second: 'Review', result: 'Ready'} as const;

export const WalletImport: React.FC<MockProps> = ({beat}) => {
  const visual = beat?.visual;
  const phase = visual?.phase ?? 'first';
  const wallet = visual?.badge ?? 'Workshop treasury';
  const [filename = 'workshop.json'] = visual?.rows ?? [];
  return <Stage name="Import Wallet wizard" style={stack}>
    <div style={row}><Glyph name="wallet" size={46}/><Title>Import Wallet</Title></div>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12}}>
      {Object.values(importSteps).map(step => {
        const active = step === importSteps[phase];
        return <div key={step} style={{borderTop: `6px solid ${active ? theme.ink : theme.glassBorder}`, paddingTop: 9}}>
          <Label color={active ? theme.white : theme.muted}>{step}</Label>
        </div>;
      })}
    </div>
    {phase === 'first' && <div style={{...stack, gap: 16}}>
      <div style={{...spread, padding: '14px 20px', border: `3px solid ${theme.muted}`, background: theme.bg, borderRadius: 16}}>
        <strong style={{fontSize: text.body}}>Upload JSON</strong>
        <svg aria-hidden width="36" height="24" viewBox="0 0 36 24">
          <path d="m4 5 14 14L32 5" fill="none" stroke={theme.muted} strokeWidth="4"/>
        </svg>
      </div>
      <div style={{...row, padding: '18px 20px', borderRadius: 16, background: theme.glass}}>
        <svg aria-hidden width="52" height="62" viewBox="0 0 52 62" fill="none" stroke={theme.muted} strokeWidth="3"
          strokeLinejoin="round" style={{flexShrink: 0}}>
          <path d="M5 2h27l15 15v43H5z M32 2v16h15 M20 28l-8 9 8 9m11-18 8 9-8 9"/>
        </svg>
        <div><Label color={theme.muted}>Backup file</Label><strong style={{fontSize: text.body}}>{filename}</strong></div>
      </div>
    </div>}
    {phase === 'second' && <>
      <div><Label color={theme.muted}>Wallet info</Label><Title style={{marginTop: 8}}>{wallet}</Title></div>
      <div style={{...spread, borderTop: `2px solid ${theme.glassBorder}`, paddingTop: 18, flexWrap: 'wrap'}}>
        <Label color={theme.muted}>JSON backup file</Label>
        <span style={{padding: '10px 18px', borderRadius: 12, background: theme.ink, color: theme.bg, fontSize: text.label}}>Import wallet</span>
      </div>
    </>}
    {phase === 'result' && <>
      <CheckLabel>Wallet imported</CheckLabel>
      <Title>{wallet}</Title>
      <div style={{...spread, borderTop: `2px solid ${theme.glassBorder}`, paddingTop: 18}}>
        <Label>Go to Wallet</Label><span aria-hidden style={{fontSize: text.body}}>→</span>
      </div>
    </>}
  </Stage>;
};
