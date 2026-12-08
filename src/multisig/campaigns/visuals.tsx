import React from 'react';
import {Img, Interactive, staticFile, useCurrentFrame} from 'remotion';
import {GlassPanel} from '../components/ScenePrimitives';
import {fadeIn, fadeUp} from '../components/motion';
import {theme} from '../../shared/theme';
import type {CampaignBeat, CampaignVisualKind} from './types';

const Row: React.FC<{label: string; value?: string; active?: boolean}> = ({
  label,
  value,
  active = false,
}) => (
  <Interactive.Div
    name={`Row ${label}`}
    style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 16,
      padding: '16px 18px',
      borderRadius: 16,
      background: active ? 'rgba(139,127,240,0.18)' : 'rgba(255,255,255,0.04)',
      border: active ? `1px solid rgba(139,127,240,0.35)` : `1px solid ${theme.glassBorder}`,
      fontSize: 24,
      fontWeight: 600,
    }}
  >
    <span>{label}</span>
    {value ? <span style={{color: theme.muted, fontWeight: 500}}>{value}</span> : null}
  </Interactive.Div>
);

const HeroMark: React.FC<{beat?: CampaignBeat}> = ({beat}) => {
  const frame = useCurrentFrame();
  return (
    <GlassPanel name="Hero mark" style={{...fadeUp(frame, 18, 48), padding: 40, alignItems: 'center'}}>
      <Img
        src={staticFile('brand/logo-mesh-white-256x256.png')}
        style={{width: 120, height: 120, objectFit: 'contain', opacity: fadeIn(frame, 24)}}
      />
      <Interactive.Div
        name="Hero badge"
        style={{
          marginTop: 28,
          fontSize: 28,
          fontWeight: 700,
          color: theme.accentCyan,
          opacity: fadeIn(frame, 36),
        }}
      >
        {beat?.visual?.badge ?? 'Mesh Multisig'}
      </Interactive.Div>
      <Interactive.Div
        name="Hero rows"
        style={{marginTop: 24, display: 'flex', flexDirection: 'column', gap: 12, width: '100%'}}
      >
        {(beat?.visual?.rows ?? ['Treasury', 'Governance', 'Collaboration']).map((row, index) => (
          <Row key={row} label={row} active={index === 0} />
        ))}
      </Interactive.Div>
    </GlassPanel>
  );
};

const ThresholdRing: React.FC<{beat?: CampaignBeat}> = ({beat}) => {
  const frame = useCurrentFrame();
  const progress = fadeIn(frame, 20, 50);
  return (
    <GlassPanel name="Threshold ring" style={{...fadeUp(frame, 16, 40)}}>
      <Interactive.Div name="Ring layout" style={{display: 'flex', alignItems: 'center', gap: 36}}>
        <Interactive.Div
          name="Ring"
          style={{
            width: 180,
            height: 180,
            borderRadius: 999,
            border: `10px solid ${theme.surfaceRaised}`,
            background: `conic-gradient(${theme.accent} ${progress * 216}deg, ${theme.surfaceRaised} 0deg)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          <Interactive.Div
            name="Ring hole"
            style={{
              width: 128,
              height: 128,
              borderRadius: 999,
              background: theme.bg,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              fontWeight: 800,
            }}
          >
            <span style={{fontSize: 42, letterSpacing: -1}}>3/5</span>
            <span style={{fontSize: 18, color: theme.muted, fontWeight: 600}}>quorum</span>
          </Interactive.Div>
        </Interactive.Div>
        <Interactive.Div name="Threshold copy" style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 12}}>
          <div style={{fontSize: 28, fontWeight: 700}}>{beat?.visual?.badge ?? 'At least 3 of 5'}</div>
          {(beat?.visual?.rows ?? ['No single point of failure', 'Set your own threshold', 'Every signer invited']).map(
            (row) => (
              <Row key={row} label={row} />
            ),
          )}
        </Interactive.Div>
      </Interactive.Div>
    </GlassPanel>
  );
};

const SignerList: React.FC<{beat?: CampaignBeat}> = ({beat}) => {
  const frame = useCurrentFrame();
  const signers = beat?.visual?.rows ?? ['Ada — owner', 'Ben — cosigner', 'Cy — cosigner'];
  return (
    <GlassPanel name="Signer list" style={{...fadeUp(frame, 14, 36)}}>
      <Interactive.Div name="Signer header" style={{display: 'flex', justifyContent: 'space-between', marginBottom: 18}}>
        <span style={{fontSize: 26, fontWeight: 700}}>{beat?.visual?.badge ?? 'Invite & verify'}</span>
        <span style={{color: theme.emerald, fontSize: 22, fontWeight: 700}}>Verified</span>
      </Interactive.Div>
      <Interactive.Div name="Signers" style={{display: 'flex', flexDirection: 'column', gap: 12}}>
        {signers.map((signer, index) => (
          <Interactive.Div
            key={signer}
            name={`Signer ${index + 1}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: '18px 16px',
              borderRadius: 16,
              background: 'rgba(255,255,255,0.04)',
              border: `1px solid ${theme.glassBorder}`,
              opacity: fadeIn(frame, 22 + index * 10),
            }}
          >
            <Interactive.Div
              name="Avatar"
              style={{
                width: 44,
                height: 44,
                borderRadius: 999,
                background: index === 0 ? theme.accent : theme.surfaceRaised,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: 20,
              }}
            >
              {signer.charAt(0)}
            </Interactive.Div>
            <span style={{fontSize: 24, fontWeight: 600}}>{signer}</span>
          </Interactive.Div>
        ))}
      </Interactive.Div>
    </GlassPanel>
  );
};

const PendingTx: React.FC<{beat?: CampaignBeat}> = ({beat}) => {
  const frame = useCurrentFrame();
  return (
    <GlassPanel name="Pending transaction" style={{...fadeUp(frame, 14, 36)}}>
      <Interactive.Div name="Tx header" style={{display: 'flex', justifyContent: 'space-between', marginBottom: 20}}>
        <span style={{fontSize: 26, fontWeight: 700}}>{beat?.visual?.badge ?? 'Pending tx'}</span>
        <span style={{color: theme.amber, fontSize: 22, fontWeight: 700}}>2 of 3 signed</span>
      </Interactive.Div>
      <Interactive.Div
        name="Amount"
        style={{fontSize: 48, fontWeight: 800, letterSpacing: -2, marginBottom: 18}}
      >
        ₳ 12,500
      </Interactive.Div>
      <Interactive.Div name="Tx rows" style={{display: 'flex', flexDirection: 'column', gap: 12}}>
        {(beat?.visual?.rows ?? ['Ada signed', 'Ben signed', 'Cy waiting']).map((row, index) => (
          <Row
            key={row}
            label={row}
            value={index < 2 ? '✓' : '…'}
            active={index === 2}
          />
        ))}
      </Interactive.Div>
    </GlassPanel>
  );
};

const GovernanceBallot: React.FC<{beat?: CampaignBeat}> = ({beat}) => {
  const frame = useCurrentFrame();
  return (
    <GlassPanel name="Governance ballot" style={{...fadeUp(frame, 14, 36)}}>
      <Interactive.Div name="Ballot header" style={{marginBottom: 18}}>
        <div style={{fontSize: 22, color: theme.muted, fontWeight: 600}}>Active proposal</div>
        <div style={{marginTop: 8, fontSize: 28, fontWeight: 700}}>
          {beat?.visual?.badge ?? 'Cardano governance vote'}
        </div>
      </Interactive.Div>
      <Interactive.Div name="Vote options" style={{display: 'flex', gap: 12, marginBottom: 16}}>
        {['Yes', 'No', 'Abstain'].map((option, index) => (
          <Interactive.Div
            key={option}
            name={`Vote ${option}`}
            style={{
              flex: 1,
              padding: '22px 12px',
              borderRadius: 18,
              textAlign: 'center',
              fontWeight: 800,
              fontSize: 24,
              background: index === 0 ? 'rgba(52,211,153,0.18)' : 'rgba(255,255,255,0.04)',
              border:
                index === 0
                  ? `1px solid rgba(52,211,153,0.45)`
                  : `1px solid ${theme.glassBorder}`,
              color: index === 0 ? theme.emerald : theme.white,
              opacity: fadeIn(frame, 24 + index * 8),
            }}
          >
            {option}
          </Interactive.Div>
        ))}
      </Interactive.Div>
      <Interactive.Div name="Ballot rows" style={{display: 'flex', flexDirection: 'column', gap: 12}}>
        {(beat?.visual?.rows ?? ['Team quorum required', 'Rationale attached', 'Submit together']).map((row) => (
          <Row key={row} label={row} />
        ))}
      </Interactive.Div>
    </GlassPanel>
  );
};

const McpConnect: React.FC<{beat?: CampaignBeat}> = ({beat}) => {
  const frame = useCurrentFrame();
  return (
    <GlassPanel name="MCP connect" style={{...fadeUp(frame, 14, 36), background: '#0b1220'}}>
      <Interactive.Div name="MCP header" style={{display: 'flex', justifyContent: 'space-between', marginBottom: 16}}>
        <span style={{fontSize: 24, fontWeight: 700, color: theme.emerald}}>MCP</span>
        <span style={{fontSize: 20, color: theme.muted}}>read & draft only</span>
      </Interactive.Div>
      <Interactive.Div
        name="Code block"
        style={{
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
          fontSize: 22,
          lineHeight: 1.5,
          color: theme.emerald,
          background: 'rgba(0,0,0,0.35)',
          borderRadius: 16,
          padding: 22,
          border: `1px solid ${theme.glassBorder}`,
          opacity: fadeIn(frame, 20),
        }}
      >
        <div>{'{'}&quot;mcpServers&quot;: {'{'}</div>
        <div style={{paddingLeft: 18}}>&quot;mesh-multisig&quot;: {'{'}</div>
        <div style={{paddingLeft: 36}}>&quot;url&quot;: &quot;…/mcp&quot;</div>
        <div style={{paddingLeft: 18}}>{'}'}</div>
        <div>{'}'}{'}'}</div>
      </Interactive.Div>
      <Interactive.Div name="MCP rows" style={{marginTop: 16, display: 'flex', flexDirection: 'column', gap: 12}}>
        {(beat?.visual?.rows ?? [beat?.visual?.badge ?? 'Connect any AI agent', 'No API key to paste', 'You keep the keys']).map(
          (row) => (
            <Row key={row} label={row} />
          ),
        )}
      </Interactive.Div>
    </GlassPanel>
  );
};

const visualRegistry: Record<CampaignVisualKind, React.FC<{beat?: CampaignBeat}>> = {
  'hero-mark': HeroMark,
  'threshold-ring': ThresholdRing,
  'signer-list': SignerList,
  'pending-tx': PendingTx,
  'governance-ballot': GovernanceBallot,
  'mcp-connect': McpConnect,
};

export const CampaignVisual: React.FC<{
  kind: CampaignVisualKind;
  beat?: CampaignBeat;
}> = ({kind, beat}) => {
  const Visual = visualRegistry[kind];
  return <Visual beat={beat} />;
};

export const visualKinds = Object.keys(visualRegistry) as CampaignVisualKind[];
