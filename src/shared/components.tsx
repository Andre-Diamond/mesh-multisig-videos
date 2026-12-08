import React from 'react';
import {Easing, Img, Interactive, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {meshFontFamily} from './fonts';
import {theme} from './theme';

export const Background: React.FC<{
  light?: boolean;
  children: React.ReactNode;
}> = ({light = false, children}) => (
  <Interactive.Div
    name="Scene background"
    style={{
      flex: 1,
      position: 'relative',
      overflow: 'hidden',
      backgroundColor: light ? theme.bg : theme.bgDeep,
      backgroundImage: theme.aurora,
      color: theme.ink,
      fontFamily: meshFontFamily,
    }}
  >
    {children}
  </Interactive.Div>
);

export const brandLogoSrc = (dark = false) =>
  staticFile(dark ? 'brand/logo-mesh-black.svg' : 'brand/logo-mesh-white.svg');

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
      width: height,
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
    <Interactive.Div name="Mesh wordmark" style={{display: 'flex', alignItems: 'center', gap: logoGap, fontFamily: meshFontFamily}}>
      {showLogo ? <BrandLogo dark={dark} height={logoHeight} /> : null}
      <Interactive.Div
        name="Mesh name"
        style={{
          fontSize,
          lineHeight: 1,
          fontWeight: 800,
          letterSpacing: -1.2 * scale,
          color: dark ? theme.bg : theme.white,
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
      background: dark ? 'rgba(0,0,0,0.05)' : theme.glass,
      border: `1px solid ${dark ? 'rgba(0,0,0,0.12)' : theme.glassBorder}`,
      color: dark ? theme.bg : theme.ink,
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
