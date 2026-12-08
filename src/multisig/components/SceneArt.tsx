import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Wordmark} from '../../shared/components';
import {meshFontFamily} from '../../shared/fonts';
import {theme} from '../../shared/theme';
import type {MultisigPresetId} from '../campaigns/types';
import {arrival} from './motion';

export type Direction = {id: MultisigPresetId; masthead?: string};
export const two = (n: number) => String(n).padStart(2, '0');
export const smallType: React.CSSProperties = {
  fontSize: 24, lineHeight: 1.2, fontWeight: 600, letterSpacing: '.015em', color: theme.muted,
};

const masthead: Record<MultisigPresetId, string> = {
  'promo-hero': 'Feature spotlight', 'promo-split': 'Flow schematic', 'feature-demo': 'Product tour',
  governance: 'Governance desk', 'mcp-agent': 'MCP workbench', onboarding: 'Field guide',
};

// All scenes have the same canvas and safe area, including stand-alone Studio scenes.
export const ScenePage: React.FC<{
  direction: Direction; children: React.ReactNode; name: string;
}> = ({direction, children, name}) => (
  <AbsoluteFill data-scene={name} data-direction={direction.id} style={{
    backgroundColor: theme.bg, backgroundImage: theme.aurora, color: theme.ink,
    fontFamily: meshFontFamily, overflow: 'hidden',
  }}>
    <div style={{position: 'absolute', inset: '100px 72px 124px', display: 'flex', flexDirection: 'column'}}>
      <header style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 24,
        borderBottom: `2px solid ${theme.glassBorder}`, paddingBottom: 28}}>
        <Wordmark compact/>
        <span style={smallType}>{direction.masthead ?? masthead[direction.id]}</span>
      </header>
      {children}
    </div>
  </AbsoluteFill>
);

export const Arrow: React.FC<{size: number}> = ({size}) => (
  <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="none" style={{flexShrink: 0}}>
    <path d="M5 19 19 5M6 5h13v13" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
  </svg>
);

export const SceneTitle: React.FC<{text: string; large?: boolean; kinetic?: boolean}> = ({text, large, kinetic}) => {
  const frame = useCurrentFrame();
  return <h1 style={{margin: 0, fontSize: large ? 112 : 84, fontWeight: 650, lineHeight: 1.035,
    letterSpacing: '-.056em', textWrap: 'balance', overflowWrap: 'break-word'}}>
    {kinetic ? text.split(/\s+/).map((word, i) => {
      const progress = arrival(frame, Math.min(i * 3, 18), 13);
      return <React.Fragment key={i}>
        {i > 0 && ' '}
        <span style={{display: 'inline-block', overflow: progress < 1 ? 'clip' : 'visible',
          verticalAlign: 'top', paddingBottom: '.11em', marginBottom: '-.11em'}}>
          <span style={{display: 'inline-block', transform: `translateY(${(1 - progress) * 112}%)`}}>{word}</span>
        </span>
      </React.Fragment>;
    }) : text}
  </h1>;
};

export const SceneDetail: React.FC<{children: string}> = ({children}) => (
  <p style={{margin: 0, fontSize: 42, fontWeight: 450, lineHeight: 1.26,
    letterSpacing: '-.022em', color: theme.muted, textWrap: 'pretty'}}>{children}</p>
);
