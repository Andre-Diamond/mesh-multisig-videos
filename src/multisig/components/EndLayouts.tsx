import React from 'react';
import {useCurrentFrame} from 'remotion';
import {CLOSING_LINE, glassPanelStyle, SITE_URL, TAGLINE, theme} from '../../shared/theme';
import {Arrow, SceneTitle, smallType} from './SceneArt';
import {arrival} from './motion';

// The same destination treatment closes every film. The incoming transition
// still belongs to the preset, and the CTA remains on screen for its full hold.
export const EndLayout: React.FC<{cta: string; ctaPath?: string}> = ({cta, ctaPath}) => {
  const reveal = arrival(useCurrentFrame(), 2, 20);
  return <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 48}}>
    <span style={smallType}>{CLOSING_LINE}</span>
    <SceneTitle text={TAGLINE} large/>
    <div style={{...glassPanelStyle, padding: 32, display: 'grid', gap: 28,
      transform: `translateY(${(1 - reveal) * 26}px)`}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 28,
        background: theme.ink, color: theme.bg, padding: '22px 30px', borderRadius: 16,
        fontSize: 48, fontWeight: 630, lineHeight: 1.12, letterSpacing: '-.035em'}}>
        <span>{cta}</span><Arrow size={42}/>
      </div>
      <div style={{fontSize: 32, fontWeight: 500, color: theme.muted, overflowWrap: 'anywhere'}}>
        {ctaPath ? <>{new URL(SITE_URL).host}<wbr/>{ctaPath}</> : SITE_URL}
      </div>
    </div>
  </div>;
};
