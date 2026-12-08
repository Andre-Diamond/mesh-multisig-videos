import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Glyph, Label, Stage, text, theme, Title, type MockProps} from './MockStage';

export const McpConnect: React.FC<MockProps> = ({beat}) => {
  const visual = beat?.visual;
  const reveal = interpolate(useCurrentFrame(), [8, 34], [100, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <Stage name="MCP client and server">
      <div style={{display: 'flex', alignItems: 'center', gap: 14, color: theme.ink}}>
        <Glyph name="agent" size={49}/>
        <div style={{height: 2, width: '6%', borderTop: `3px dashed ${theme.mutedDim}`}}/>
        <span style={{fontWeight: 800, fontSize: text.label}}>MCP</span>
        <div style={{height: 2, flex: 1, borderTop: `3px dashed ${theme.mutedDim}`}}/>
        <Glyph name="wallet" size={47}/>
        <Label>Mesh Multisig</Label>
      </div>
      <Title style={{marginTop: 32}}>{visual?.badge ?? 'MCP client'}</Title>
      <div style={{
        marginTop: 22, padding: '22px 26px', background: theme.bg,
        borderLeft: `5px solid ${theme.mutedDim}`, borderRadius: '0 17px 17px 0',
      }}>
        <Label color={theme.muted}>{visual?.rows?.[0] ?? 'Server URL'}</Label>
        <div style={{fontSize: text.body, lineHeight: 1.18, marginTop: 10, fontWeight: 700, clipPath: `inset(0 ${reveal}% 0 0)`}}>
          {visual?.rows?.[1] ?? <>https://multisig.meshjs.dev<wbr/><span style={{whiteSpace: 'nowrap'}}>/api/mcp</span></>}
        </div>
      </div>
    </Stage>
  );
};

export const AgentConsent: React.FC<MockProps> = ({beat}) => {
  const visual = beat?.visual;
  // This is the user's narrowed example grant, not the browser's initial
  // defaults. A real client may request other scopes.
  const scopes = [
    {name: visual?.rows?.[0] ?? 'wallets:read', granted: true},
    {name: visual?.rows?.[1] ?? 'transactions:write', granted: false},
  ];
  return (
    <Stage name="Browser consent example">
      <div style={{display: 'flex', gap: 16, alignItems: 'center', color: theme.muted}}>
        <Glyph name="lock" size={42}/><Label>Browser authorization</Label>
      </div>
      <Title style={{marginTop: 15}}>{visual?.badge ?? 'Example consent'}</Title>
      <div style={{display: 'grid', gap: 16, borderTop: `2px solid ${theme.glassBorder}`, paddingTop: 22, marginTop: 24}}>
        {scopes.map(({name, granted}) => (
          <div key={name} style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <span style={{
              display: 'grid', placeItems: 'center', width: 44, height: 44, flexShrink: 0,
              borderRadius: 9, background: granted ? theme.ink : theme.bg, border: `3px solid ${granted ? theme.ink : theme.mutedDim}`,
              color: theme.bg,
            }}>{granted && <Glyph name="check" size={34}/>}</span>
            <strong style={{fontSize: text.body, letterSpacing: '-.025em'}}>{name}</strong>
          </div>
        ))}
      </div>
    </Stage>
  );
};
