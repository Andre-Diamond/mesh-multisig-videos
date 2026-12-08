import React from 'react';
import {useCurrentFrame} from 'remotion';
import {glassPanelStyle, theme} from '../../shared/theme';
import {type Direction, SceneDetail, SceneTitle, smallType, two} from './SceneArt';
import {arrival} from './motion';

export type LayoutProps = {
  direction: Direction; mode: 'hook' | 'body'; eyebrow?: string; headline: string;
  support: string; visual?: React.ReactNode; index: number;
};

const stack: React.CSSProperties = {
  flex: '1 1 0', minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 48,
};
const heading = (p: LayoutProps) => <div>
  {p.eyebrow && <div data-slot="eyebrow" style={{...smallType, marginBottom: 24}}>{p.eyebrow}</div>}
  <SceneTitle text={p.headline} large={p.mode === 'hook' && !p.visual} kinetic={p.direction.id === 'promo-hero'}/>
</div>;
const detail = (p: LayoutProps) => <SceneDetail>{p.support}</SceneDetail>;
const exhibit = (p: LayoutProps, style?: React.CSSProperties) => p.visual &&
  <div data-slot="visual" style={{minWidth: 0, ...style}}>{p.visual}</div>;

const Poster: React.FC<LayoutProps> = p => (
  <div style={stack}>{heading(p)}{detail(p)}{exhibit(p)}</div>
);

// The route is an editorial divider, not a second representation of the transaction.
const Schematic: React.FC<LayoutProps> = p => {
  const frame = useCurrentFrame();
  const draw = arrival(frame, 2, 36);
  return <div style={stack}>
    {heading(p)}
    <svg aria-hidden width="100%" height="58" viewBox="0 0 936 58" fill="none">
      <path d="M12 43H305L350 14H923" stroke={theme.border} strokeWidth="3"/>
      <path d="M12 43H305L350 14H923" pathLength="1" stroke={theme.ink} strokeWidth="3"
        strokeDasharray="1" strokeDashoffset={1 - draw}/>
      <circle cx="12" cy="43" r="7" fill={theme.ink}/>
      <circle cx="923" cy="14" r={7 * arrival(frame, 29, 10)} fill={theme.ink}/>
    </svg>
    {exhibit(p)}{detail(p)}
  </div>;
};

const Walkthrough: React.FC<LayoutProps> = p => {
  const lift = arrival(useCurrentFrame(), 0, 30);
  const focus: React.CSSProperties = {
    transform: `translateY(${(1 - lift) * 80}px) scale(${.963 + .037 * lift})`,
    transformOrigin: 'center bottom', opacity: .3 + .7 * lift,
  };
  return <div style={stack}>
    {p.visual
      ? <>{exhibit(p, focus)}{heading(p)}</>
      : <div style={{...glassPanelStyle, padding: '56px 40px', ...focus}}>{heading(p)}</div>}
    {detail(p)}
  </div>;
};

const Briefing: React.FC<LayoutProps> = p => {
  const frame = useCurrentFrame();
  const open = arrival(frame, 0, 24);
  const mark = arrival(frame, 24, 22);
  const recordStyle: React.CSSProperties = {clipPath: `inset(0 0 ${(1 - open) * 100}% 0)`};
  return <div style={{...stack, '--finding-width': `${mark * 100}%`} as React.CSSProperties}>
    {heading(p)}
    <div style={{position: 'relative', paddingBlock: 30, borderTop: `2px solid ${theme.glassBorder}`,
      ...(!p.visual && recordStyle)}}>
      {detail(p)}
      {!p.visual && <div aria-hidden style={{position: 'absolute', bottom: 0, width: 126, height: 4, background: theme.ink,
        transform: `scaleX(${mark})`, transformOrigin: 'left'}}/>}
    </div>
    {exhibit(p, recordStyle)}
  </div>;
};

const Workbench: React.FC<LayoutProps> = p => {
  const frame = useCurrentFrame();
  const prompt = arrival(frame, 0, 16);
  const response = arrival(frame, 16, 20);
  return <div style={stack}>
    <div style={{position: 'relative', paddingLeft: 52, opacity: prompt, transform: `translateX(${(1 - prompt) * -30}px)`}}>
      <span aria-hidden style={{position: 'absolute', left: 0, top: p.eyebrow ? 48 : 0,
        color: theme.muted, fontSize: 74, lineHeight: 1}}>›</span>
      {heading(p)}
    </div>
    <div style={{...glassPanelStyle, padding: '32px 38px', marginLeft: 48,
      opacity: response, transform: `translateY(${(1 - response) * 22}px)`}}>{detail(p)}</div>
    {exhibit(p)}
  </div>;
};

const FieldGuide: React.FC<LayoutProps> = p => {
  const frame = useCurrentFrame();
  const turn = arrival(frame, 0, 17);
  const rise = arrival(frame, 5, 23);
  // The cover has its own mark; only body scenes count as steps.
  const current = p.mode === 'hook' ? '↗' : two(p.index + 1);
  const previous = p.mode === 'hook' || p.index === 0 ? '·' : two(p.index);
  return <div style={stack}>
    <div style={{...glassPanelStyle, width: 84, height: 68, overflow: 'hidden', textAlign: 'center',
      fontSize: 38, fontWeight: 650, fontVariantNumeric: 'tabular-nums', lineHeight: '68px'}}>
      <div style={{transform: `translateY(${-68 * turn}px)`}}>
        <div aria-hidden>{previous}</div><div>{current}</div>
      </div>
    </div>
    <div style={{display: 'grid', gap: 28, transform: `translateY(${(1 - rise) * 40}px)`, opacity: .3 + .7 * rise}}>
      {heading(p)}{detail(p)}
    </div>
    {exhibit(p)}
  </div>;
};

const layouts: Record<Direction['id'], React.FC<LayoutProps>> = {
  'promo-hero': Poster, 'promo-split': Schematic, 'feature-demo': Walkthrough,
  governance: Briefing, 'mcp-agent': Workbench, onboarding: FieldGuide,
};

export const SceneLayout: React.FC<LayoutProps> = p => {
  const Layout = layouts[p.direction.id];
  return <Layout {...p}/>;
};
