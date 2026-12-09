import type {CSSProperties} from 'react';

// Based on the product's .dark tokens in src/styles/globals.css. The primary
// action is near-white; colour belongs to status indicators and ambient light.
export const theme = {
  bg: '#121212',
  bgDeep: '#090909',
  surface: '#191919',
  surfaceRaised: '#1f1f1f',
  glass: 'rgba(255,255,255,0.05)',
  glassBorder: 'rgba(255,255,255,0.10)',
  white: '#FFFFFF',
  ink: '#fafafa',
  muted: '#a6a6a6',
  mutedDim: '#919191',
  accent: '#fafafa',
  accentCyan: '#67adba',
  accentBlue: '#809cda',
  emerald: '#4ade80',
  emeraldDeep: '#15803d',
  amber: '#fbbf24',
  border: '#262626',
  zinc: '#71717a',
  // The product's aurora hues, at homepage intensity. Layer over bg or bgDeep.
  aurora: [
    'radial-gradient(ellipse at 2% 5%, hsl(222 70% 66% / 0.14), transparent 49%)',
    'radial-gradient(ellipse at 98% 22%, hsl(268 55% 68% / 0.12), transparent 45%)',
    'radial-gradient(ellipse at 45% 105%, hsl(190 65% 64% / 0.11), transparent 48%)',
  ].join(', '),
};

export const panelShadow = '0 16px 40px rgba(0, 0, 0, 0.27)';

export const glassPanelStyle = {
  borderRadius: 24,
  border: `1px solid ${theme.glassBorder}`,
  background: theme.glass,
  boxShadow: panelShadow,
} satisfies CSSProperties;

export const PRODUCT_NAME = 'Mesh Multisig';
export const SITE_URL = 'https://multisig.meshjs.dev';
export const TAGLINE = `Manage your team’s wallet with ${PRODUCT_NAME}.`;
export const CLOSING_LINE = 'Free, open-source, Cardano-native';
