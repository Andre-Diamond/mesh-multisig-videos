import React from 'react';
import {Interactive, interpolate, useCurrentFrame} from 'remotion';
import {AnimatedIn} from '../../shared/components';
import {glassPanelStyle, theme} from '../../shared/theme';
import {EndLayout} from './EndLayouts';
import {type Direction, ScenePage, smallType, two} from './SceneArt';
import {SceneLayout, type LayoutProps} from './SceneLayouts';
import {meshEase} from './motion';

export const Enter: React.FC<React.ComponentProps<typeof AnimatedIn>> = (props) => (
  <AnimatedIn duration={1.8} {...props}/>
);

export const GlassPanel: React.FC<{
  children: React.ReactNode; name?: string; style?: React.CSSProperties;
}> = ({children, name = 'Glass panel', style}) => (
  <Interactive.Div name={name} style={{
    ...glassPanelStyle, color: theme.ink, padding: 32, ...style,
  }}>{children}</Interactive.Div>
);

export const HookScaffold: React.FC<Omit<LayoutProps, 'mode' | 'index'>> = (props) => (
  <ScenePage direction={props.direction} name="hook">
    <SceneLayout {...props} mode="hook" index={0}/>
  </ScenePage>
);

export const BodyScaffold: React.FC<Omit<LayoutProps, 'mode'> & {footer?: React.ReactNode}> =
  ({footer, ...props}) => (
    <ScenePage direction={props.direction} name="beat">
      <SceneLayout {...props} mode="body"/>
      {footer}
    </ScenePage>
  );

export const ProgressFooter: React.FC<{index: number; total: number; status: string}> =
  ({index, total, status}) => {
    const frame = useCurrentFrame();
    const fill = interpolate(frame, [0, 84], [0, 100], {
      extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: meshEase,
    });
    return <footer data-slot="progress" style={{paddingTop: 24, flexShrink: 0}}>
      <div style={{...smallType, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
        gap: 20}}>
        <span>{status}</span><span>{two(index + 1)} / {two(total)}</span>
      </div>
      <div style={{display: 'flex', gap: 10, marginTop: 14}}>
        {Array.from({length: total}, (_, i) => <div key={i} style={{flex: 1, height: 8,
          background: theme.surfaceRaised, borderRadius: 4, overflow: 'hidden'}}>
          <div style={{width: `${i < index ? 100 : i === index ? fill : 0}%`, height: '100%', background: theme.ink}}/>
        </div>)}
      </div>
    </footer>;
  };

export const MeshEndCard: React.FC<{ctaLabel: string; ctaPath?: string; direction: Direction}> =
  ({ctaLabel, ctaPath, direction}) => (
    <ScenePage direction={direction} name="end">
      <EndLayout cta={ctaLabel} ctaPath={ctaPath}/>
    </ScenePage>
  );
