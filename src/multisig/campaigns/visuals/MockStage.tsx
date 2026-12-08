import React from 'react';
import {Interactive, useCurrentFrame} from 'remotion';
import {theme} from '../../../shared/theme';
import {fadeUp} from '../../components/motion';
import type {CampaignBeat} from '../types';

export {theme};
export type MockProps = {beat?: CampaignBeat};

// Each prop is a real text size in the final 1080px film. Container units let
// the same exhibit sit inside a narrower hook without shrinking the whole card.
export const text = {
  label: 'clamp(34px, 4.4cqw, 40px)',
  body: 'clamp(38px, 5.1cqw, 46px)',
  title: 'clamp(42px, 6.4cqw, 58px)',
  display: 'clamp(46px, 8.6cqw, 78px)',
};

export const Stage: React.FC<{
  name: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({name, children, style}) => {
  const frame = useCurrentFrame();
  return (
    <Interactive.Div name={name} style={{
      ...fadeUp(frame, 2, 20), containerType: 'inline-size', width: '100%',
      maxWidth: 900, marginInline: 'auto', boxSizing: 'border-box', minWidth: 0,
    }}>
      <div style={{
        boxSizing: 'border-box', position: 'relative', isolation: 'isolate',
        borderRadius: 24, padding: 'clamp(24px, 5cqw, 44px)', overflow: 'hidden',
        backgroundColor: theme.surface,
        backgroundImage: `linear-gradient(145deg, ${theme.surfaceRaised}, ${theme.surface})`,
        color: theme.ink, border: `2px solid ${theme.glassBorder}`,
        fontWeight: 620, lineHeight: 1.16, overflowWrap: 'anywhere', ...style,
      }}>{children}</div>
    </Interactive.Div>
  );
};

export const Label: React.FC<{children: React.ReactNode; color?: string}> = ({children, color}) => (
  <div style={{fontWeight: 650, fontSize: text.label, lineHeight: 1.18, color}}>{children}</div>
);

export const Title: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div style={{fontWeight: 800, letterSpacing: '-.045em', lineHeight: 1.05, fontSize: text.title, ...style}}>
    {children}
  </div>
);

const paths = {
  wallet: <><path d="M4 8.5V6a2 2 0 0 1 1.6-2l11-2v5M4 7h15a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 1-2Z"/><path d="M21 12h-5a2 2 0 0 0 0 4h5"/></>,
  link: <><path d="m9 15 6-6m-5-3 1.5-1.5a5 5 0 0 1 7 7L17 13m-3 5-1.5 1.5a5 5 0 1 1-7-7L7 11"/></>,
  mail: <><rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/></>,
  pen: <><path d="m4 20 4.5-1 12-12a2.1 2.1 0 0 0-3.5-3l-12 12L4 20Zm10-13 3.5 3.5"/></>,
  agent: <><rect x="3" y="7" width="18" height="13" rx="4"/><path d="M12 3v4m-5 5h1m8 0h1m-8 4h6"/></>,
  ballot: <><path d="m12 2 5 5-6 6-5-5 6-6Zm-6 9H4l-2 5v5h20v-5l-2-5h-3M2 16h20"/></>,
  lock: <><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/></>,
  check: <path d="m4 12 5 5L20 6"/>,
  users: <><circle cx="9" cy="8" r="3.5"/><path d="M2 21v-2a7 7 0 0 1 14 0v2m1-16a3.5 3.5 0 0 1 0 7m2 3a6 6 0 0 1 3 6"/></>,
};

export const Glyph: React.FC<{name: keyof typeof paths; size?: number | string}> = ({name, size = 42}) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
    style={{width: size, height: size, display: 'block', flexShrink: 0}}>
    {paths[name]}
  </svg>
);
