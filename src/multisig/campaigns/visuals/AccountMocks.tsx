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

export const CborImport: React.FC<MockProps> = ({beat}) => {
  const visual = beat?.visual;
  const phase = visual?.phase ?? 'first';
  const wallet = visual?.badge ?? 'Studio fund';
  const [policy = 'atLeast', required = '2', total = '3'] = visual?.rows ?? [];

  if (phase === 'first') {
    return <Stage name="Paste CBOR" style={stack}>
      <div style={{...row, color: theme.muted}}>
        <Glyph name="link" size={44}/><Label>Import · Paste CBOR</Label>
      </div>
      <Title>{wallet}</Title>
      <div style={{...stack, gap: 14, padding: 22, borderRadius: 16, background: theme.glass}}>
        <Label color={theme.muted}>Script CBOR (hex)</Label>
        <strong style={{fontSize: text.body, fontFamily: 'ui-monospace, monospace', letterSpacing: '-0.02em'}}>
          8201…
        </strong>
        <Label color={theme.muted}>Decoded · {policy} · {required} of {total}</Label>
      </div>
      <div style={{
        padding: '18px 22px', borderRadius: 16, textAlign: 'center',
        background: theme.ink, color: theme.bg, fontWeight: 800, fontSize: text.body,
      }}>Continue</div>
    </Stage>;
  }

  if (phase === 'second') {
    return <Stage name="List the signers" style={stack}>
      <Label color={theme.muted}>One address per line</Label>
      <Title>Match every key hash</Title>
      <div style={{...stack, gap: 12, padding: 22, borderRadius: 16, background: theme.glass}}>
        {['Alice · stake1…', 'Bob · stake1…', 'Carol · stake1…'].slice(0, Number(total) || 3).map((line) => (
          <div key={line} style={spread}>
            <Label>{line}</Label>
            <CheckLabel>ok</CheckLabel>
          </div>
        ))}
      </div>
      <Label color={theme.muted}>Your connected stake address must be listed.</Label>
    </Stage>;
  }

  return <Stage name="Review & import" style={stack}>
    <div style={{...row, color: theme.muted}}>
      <Glyph name="wallet" size={44}/><Label>Import wallet</Label>
    </div>
    <Title>{wallet}</Title>
    <div style={{...stack, gap: 14, padding: 22, borderRadius: 16, background: theme.glass}}>
      <Label color={theme.muted}>Signing policy</Label>
      <strong style={{fontSize: text.body}}>{required} of {total} must approve</strong>
      <CheckLabel>Script hash matches</CheckLabel>
    </div>
    <div style={{
      padding: '18px 22px', borderRadius: 16, textAlign: 'center',
      background: theme.ink, color: theme.bg, fontWeight: 800, fontSize: text.body,
    }}>Import</div>
    <Label color={theme.muted}>Reconstructs the script. No funds move.</Label>
  </Stage>;
};

export const OnchainDiscovery: React.FC<MockProps> = ({beat}) => {
  const visual = beat?.visual;
  const phase = visual?.phase ?? 'first';
  const wallet = visual?.badge ?? 'Studio fund';
  const [label = '1854', signer = 'Alice'] = visual?.rows ?? [];

  if (phase === 'first') {
    return <Stage name="Register Wallet" style={stack}>
      <div style={{...row, color: theme.muted}}>
        <Glyph name="wallet" size={44}/><Label>Wallet Info</Label>
      </div>
      <Title>{wallet}</Title>
      <div style={{...stack, gap: 14, padding: 22, borderRadius: 16, background: theme.glass}}>
        <Label color={theme.muted}>CIP-0146 · label {label}</Label>
        <strong style={{fontSize: text.body}}>Metadata preview</strong>
        <Label color={theme.muted}>Participants by key hash</Label>
      </div>
      <div style={{
        padding: '18px 22px', borderRadius: 16, textAlign: 'center',
        background: theme.ink, color: theme.bg, fontWeight: 800, fontSize: text.body,
      }}>Register Wallet</div>
    </Stage>;
  }

  if (phase === 'second') {
    return <Stage name="Registration pending" style={stack}>
      <Label color={theme.amber}>Awaiting signatures</Label>
      <Title>CIP-0146 wallet registration</Title>
      <div style={{...stack, gap: 12, padding: 22, borderRadius: 16, background: theme.glass}}>
        <Label color={theme.muted}>Pending transaction</Label>
        <strong style={{fontSize: text.body}}>{wallet}</strong>
        <Label>Self-spend · metadata label {label}</Label>
      </div>
      <div style={{...spread, flexWrap: 'wrap'}}>
        <Label color={theme.muted}>Review pending transactions</Label>
        <span aria-hidden style={{fontSize: text.body}}>→</span>
      </div>
    </Stage>;
  }

  return <Stage name="Discover on-chain" style={stack}>
    <div style={{...row, color: theme.muted}}>
      <Glyph name="link" size={44}/><Label>Import · Discover on-chain</Label>
    </div>
    <Title>Discover registered wallets</Title>
    <div style={{...stack, gap: 14, padding: 22, borderRadius: 16, background: theme.glass}}>
      <div style={{...spread, flexWrap: 'wrap'}}>
        <strong style={{fontSize: text.body}}>{wallet}</strong>
        <CheckLabel>match</CheckLabel>
      </div>
      <Label color={theme.muted}>Includes {signer} · same on-chain address</Label>
    </div>
    <div style={{
      padding: '18px 22px', borderRadius: 16, textAlign: 'center',
      background: theme.ink, color: theme.bg, fontWeight: 800, fontSize: text.body,
    }}>Import</div>
    <Label color={theme.muted}>No funds move.</Label>
  </Stage>;
};
