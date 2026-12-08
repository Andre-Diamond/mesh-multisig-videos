import React from 'react';
import {Easing, Img, Interactive, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {meshFontFamily} from './fonts';
import {theme} from './theme';

export const Background: React.FC<{
  light?: boolean;
  children: React.ReactNode;
}> = ({light = false, children}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const s = Math.max(width, height) / 1920;
  return (
    <Interactive.Div
      name="Scene background"
      style={{
        flex: 1,
        position: 'relative',
        overflow: 'hidden',
        background: light
          ? `linear-gradient(160deg, ${theme.surface} 0%, ${theme.bg} 55%, ${theme.bgDeep} 100%)`
          : `linear-gradient(155deg, ${theme.bg} 0%, ${theme.bgDeep} 48%, #0a0a12 100%)`,
        color: theme.white,
        fontFamily: meshFontFamily,
      }}
    >
      <Interactive.Div
        name="Aurora purple"
        style={{
          position: 'absolute',
          width: 720 * s,
          height: 720 * s,
          borderRadius: 999,
          top: -240 * s,
          right: -220 * s,
          background: `radial-gradient(circle, rgba(139,127,240,${light ? '0.22' : '0.34'}) 0%, transparent 68%)`,
          filter: 'blur(8px)',
          scale: interpolate(frame, [0, 120], [0.94, 1.08], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: 'perceptual-scale',
          }),
        }}
      />
      <Interactive.Div
        name="Aurora cyan"
        style={{
          position: 'absolute',
          width: 580 * s,
          height: 580 * s,
          borderRadius: 999,
          bottom: -260 * s,
          left: -200 * s,
          background: `radial-gradient(circle, rgba(95,189,208,${light ? '0.16' : '0.26'}) 0%, transparent 70%)`,
          rotate: interpolate(frame, [0, 180], ['-8deg', '10deg'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      />
      {children}
    </Interactive.Div>
  );
};

export const brandLogoSrc = (dark = false) =>
  staticFile(dark ? 'brand/logo-mesh-black-256x256.png' : 'brand/logo-mesh-white-256x256.png');

export const BrandLogo: React.FC<{dark?: boolean; height: number; name?: string}> = ({
  dark = false,
  height,
  name = 'Mesh logo',
}) => (
  <Img
    src={brandLogoSrc(dark)}
    alt={name}
    style={{
      height,
      width: 'auto',
      objectFit: 'contain',
      flexShrink: 0,
    }}
  />
);

export const Wordmark: React.FC<{
  productName?: string;
  dark?: boolean;
  compact?: boolean;
  scale?: number;
  showLogo?: boolean;
}> = ({
  productName = 'Mesh Multisig',
  dark = false,
  compact = false,
  scale = 1,
  showLogo = true,
}) => {
  const [brand, ...product] = productName.split(' ');
  const fontSize = (compact ? 34 : 40) * scale;
  const logoHeight = fontSize * 1.05;
  const logoGap = (compact ? 12 : 14) * scale;
  return (
    <Interactive.Div name="Mesh wordmark" style={{display: 'flex', alignItems: 'center', gap: logoGap}}>
      {showLogo ? <BrandLogo dark={dark} height={logoHeight} /> : null}
      <Interactive.Div
        name="Mesh name"
        style={{
          fontSize,
          lineHeight: 1,
          fontWeight: 800,
          letterSpacing: -1.2 * scale,
          color: dark ? theme.ink : theme.white,
        }}
      >
        {brand}
        {product.length > 0 ? (
          <>
            {' '}
            <span style={{fontWeight: 500}}>{product.join(' ')}</span>
          </>
        ) : null}
      </Interactive.Div>
    </Interactive.Div>
  );
};

export const Eyebrow: React.FC<{children: React.ReactNode; dark?: boolean}> = ({
  children,
  dark = false,
}) => (
  <Interactive.Div
    name="Eyebrow"
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      alignSelf: 'flex-start',
      padding: '12px 20px',
      borderRadius: 999,
      fontSize: 22,
      fontWeight: 700,
      letterSpacing: 2,
      textTransform: 'uppercase',
      background: dark ? 'rgba(139,127,240,0.12)' : 'rgba(255,255,255,0.08)',
      border: dark ? '1px solid rgba(139,127,240,0.28)' : '1px solid rgba(255,255,255,0.14)',
      color: dark ? theme.accent : theme.accentCyan,
    }}
  >
    {children}
  </Interactive.Div>
);

export const AnimatedIn: React.FC<{
  children: React.ReactNode;
  delay?: number;
  name: string;
  y?: number;
  duration?: number;
}> = ({children, delay = 0, name, y = 44, duration = 1}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <Interactive.Div
      name={name}
      style={{
        opacity: interpolate(frame, [delay, delay + 0.45 * fps * duration], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        translate: interpolate(
          frame,
          [delay, delay + 0.55 * fps * duration],
          [`0px ${y}px`, '0px 0px'],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          },
        ),
      }}
    >
      {children}
    </Interactive.Div>
  );
};
