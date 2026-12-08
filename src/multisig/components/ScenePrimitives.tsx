import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {AnimatedIn, Background, Eyebrow, Wordmark} from '../../shared/components';
import {CLOSING_LINE, PRODUCT_NAME, SITE_URL, TAGLINE, panelShadow, theme} from '../../shared/theme';

export const Enter: React.FC<React.ComponentProps<typeof AnimatedIn>> = (props) => (
  <AnimatedIn duration={1.8} {...props} />
);

export const MeshHeadline: React.FC<{
  children: React.ReactNode;
  delay?: number;
  size?: number;
}> = ({children, delay = 8, size = 82}) => (
  <Enter name="Mesh headline" delay={delay} y={56}>
    <Interactive.Div
      name="Mesh headline text"
      style={{
        maxWidth: 920,
        color: theme.white,
        fontSize: size,
        fontWeight: 800,
        lineHeight: 1.04,
        letterSpacing: -3.6,
      }}
    >
      {children}
    </Interactive.Div>
  </Enter>
);

export const GlassPanel: React.FC<{
  children: React.ReactNode;
  name?: string;
  style?: React.CSSProperties;
}> = ({children, name = 'Glass panel', style}) => (
  <Interactive.Div
    name={name}
    style={{
      borderRadius: 28,
      background: theme.glass,
      border: `1px solid ${theme.glassBorder}`,
      boxShadow: panelShadow,
      color: theme.white,
      padding: 36,
      backdropFilter: 'blur(18px)',
      ...style,
    }}
  >
    {children}
  </Interactive.Div>
);

export const HookScaffold: React.FC<{
  eyebrow: string;
  headline: React.ReactNode;
  support: string;
  visual?: React.ReactNode;
  layout?: 'center' | 'split';
}> = ({eyebrow, headline, support, visual, layout = 'center'}) => (
  <AbsoluteFill>
    <Background>
      <Interactive.Div
        name="Hook scaffold"
        style={{
          position: 'absolute',
          inset: '110px 80px 90px',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Enter name="Hook brand">
          <Wordmark productName={PRODUCT_NAME} />
        </Enter>
        <Interactive.Div name="Hook copy" style={{marginTop: layout === 'split' ? 110 : 190}}>
          <Enter name="Hook eyebrow" delay={6}>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Enter>
          <MeshHeadline delay={12} size={layout === 'split' ? 72 : 86}>
            {headline}
          </MeshHeadline>
          <Enter name="Hook support" delay={28}>
            <Interactive.Div
              name="Hook support text"
              style={{
                marginTop: 32,
                maxWidth: 860,
                color: theme.muted,
                fontSize: 36,
                fontWeight: 500,
                lineHeight: 1.34,
              }}
            >
              {support}
            </Interactive.Div>
          </Enter>
        </Interactive.Div>
        {visual ? (
          <Interactive.Div name="Hook visual slot" style={{marginTop: 'auto'}}>
            {visual}
          </Interactive.Div>
        ) : null}
      </Interactive.Div>
    </Background>
  </AbsoluteFill>
);

export const BodyScaffold: React.FC<{
  eyebrow: string;
  headline: React.ReactNode;
  support: string;
  visual: React.ReactNode;
  footer?: React.ReactNode;
}> = ({eyebrow, headline, support, visual, footer}) => (
  <AbsoluteFill>
    <Background light>
      <Interactive.Div
        name="Body scaffold"
        style={{
          position: 'absolute',
          inset: '92px 68px 70px',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Enter name="Body brand">
          <Wordmark productName={PRODUCT_NAME} compact />
        </Enter>
        <Interactive.Div name="Body copy" style={{marginTop: 34}}>
          <Enter name="Body eyebrow" delay={4}>
            <Eyebrow dark>{eyebrow}</Eyebrow>
          </Enter>
          <MeshHeadline delay={8} size={64}>
            {headline}
          </MeshHeadline>
          <Enter name="Body support" delay={18}>
            <Interactive.Div
              name="Body support text"
              style={{
                marginTop: 20,
                maxWidth: 900,
                color: theme.muted,
                fontSize: 30,
                fontWeight: 500,
                lineHeight: 1.34,
              }}
            >
              {support}
            </Interactive.Div>
          </Enter>
        </Interactive.Div>
        <Interactive.Div
          name="Body visual slot"
          style={{marginTop: 28, flex: 1, display: 'flex', flexDirection: 'column'}}
        >
          {visual}
        </Interactive.Div>
        {footer}
      </Interactive.Div>
    </Background>
  </AbsoluteFill>
);

export const ProgressFooter: React.FC<{index: number; total: number; status?: string}> = ({
  index,
  total,
  status = 'On track',
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 84], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  return (
    <Interactive.Div name="Scene progress" style={{marginTop: 24}}>
      <Interactive.Div
        name="Progress labels"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          color: theme.mutedDim,
          fontSize: 24,
          fontWeight: 700,
        }}
      >
        <span style={{color: theme.emerald}}>✓ {status}</span>
        <span>
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </Interactive.Div>
      <Interactive.Div
        name="Progress rail"
        style={{height: 8, marginTop: 16, overflow: 'hidden', borderRadius: 99, background: theme.surfaceRaised}}
      >
        <Interactive.Div
          name="Progress fill"
          style={{
            width: `${((index + progress) / total) * 100}%`,
            height: '100%',
            borderRadius: 99,
            background: `linear-gradient(90deg, ${theme.accent}, ${theme.accentCyan})`,
          }}
        />
      </Interactive.Div>
    </Interactive.Div>
  );
};

export const MeshEndCard: React.FC<{ctaLabel: string}> = ({ctaLabel}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill>
      <Background>
        <Interactive.Div
          name="Mesh end card"
          style={{
            position: 'absolute',
            inset: '110px 72px 90px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <Enter name="End brand" delay={2}>
            <Wordmark productName={PRODUCT_NAME} />
          </Enter>
          <Interactive.Div
            name="Success icon"
            style={{
              width: 180,
              height: 180,
              marginTop: 64,
              borderRadius: 999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: `linear-gradient(145deg, ${theme.accent}, ${theme.accentCyan})`,
              boxShadow: '0 36px 90px rgba(139,127,240,0.35)',
              color: theme.white,
              fontSize: 92,
              fontWeight: 800,
              scale: interpolate(frame, [16, 58], [0.2, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.spring({damping: 20}),
                output: 'perceptual-scale',
              }),
              rotate: interpolate(frame, [16, 58], ['-18deg', '0deg'], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.spring({damping: 20}),
              }),
            }}
          >
            ✓
          </Interactive.Div>
          <MeshHeadline delay={42} size={72}>
            {TAGLINE}
          </MeshHeadline>
          <Enter name="Closing line" delay={58}>
            <Interactive.Div
              name="Closing line text"
              style={{marginTop: 24, color: theme.accentCyan, fontSize: 32, fontWeight: 600}}
            >
              {CLOSING_LINE}
            </Interactive.Div>
          </Enter>
          <Interactive.Div
            name="Call to action button"
            style={{
              minWidth: 700,
              height: 104,
              marginTop: 44,
              padding: '0 40px',
              borderRadius: 28,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: theme.white,
              color: theme.bgDeep,
              fontSize: 30,
              fontWeight: 800,
              opacity: interpolate(frame, [74, 104], [0, 1], {extrapolateRight: 'clamp'}),
              scale: interpolate(frame, [74, 116, 4 * fps, 5 * fps], [0.85, 1, 1, 1.03], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.22, 0.75, 0.18, 1),
                output: 'perceptual-scale',
              }),
            }}
          >
            {ctaLabel} →
          </Interactive.Div>
          <Enter name="Site line" delay={92}>
            <Interactive.Div name="Site line text" style={{marginTop: 28, color: theme.muted, fontSize: 26}}>
              {SITE_URL}
            </Interactive.Div>
          </Enter>
        </Interactive.Div>
      </Background>
    </AbsoluteFill>
  );
};
