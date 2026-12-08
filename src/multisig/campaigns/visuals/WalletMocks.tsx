import React from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';
import {fadeIn} from '../../components/motion';
import {Glyph, Label, Stage, text, theme, Title, type MockProps} from './MockStage';

export const HeroMark: React.FC<MockProps> = ({beat}) => {
  const visual = beat?.visual;
  return (
    <Stage name="Treasury membership card" style={{
      minHeight: 340, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 48,
    }}>
      <svg aria-hidden="true" viewBox="0 0 360 360" style={{
        position: 'absolute', right: '-9%', top: '-12%', width: '48%', opacity: .46, zIndex: -1,
      }}>
        {[68, 96, 124, 152, 180].map((r) => <circle key={r} cx="180" cy="170" r={r}
          fill="none" stroke={theme.mutedDim} strokeWidth="2.5"/>)}
      </svg>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: 14}}>
        <Label color={theme.muted}>{visual?.rows?.[0] ?? 'Team wallet'}</Label>
        <Img src={staticFile('brand/logo-mesh-white.svg')} alt="" style={{width: '13%', maxWidth: 94}}/>
      </div>
      <div>
        <Title style={{fontSize: text.display, maxWidth: '90%'}}>{visual?.badge ?? 'Mesh Multisig'}</Title>
        <div style={{marginTop: 16}}><Label>{visual?.rows?.[1] ?? 'Built on Cardano'}</Label></div>
      </div>
    </Stage>
  );
};

export const WalletSetup: React.FC<MockProps> = ({beat}) => {
  const visual = beat?.visual;
  return (
    <Stage name="Wallet setup form">
      <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
        <span style={{color: theme.muted}}><Glyph name="wallet" size={54}/></span>
        <Title>{visual?.badge ?? 'Wallet setup'}</Title>
      </div>
      <div style={{marginTop: 46}}>
        <Label color={theme.muted}>{visual?.rows?.[0] ?? 'Wallet name'}</Label>
        <div style={{
          marginTop: 14, padding: '22px 24px', borderRadius: 16, background: theme.bg,
          border: `3px solid ${theme.muted}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 18,
        }}>
          <strong style={{fontSize: text.title, letterSpacing: '-.045em'}}>{visual?.rows?.[1] ?? 'Team treasury'}</strong>
          <span style={{color: theme.muted}}><Glyph name="pen" size={36}/></span>
        </div>
      </div>
    </Stage>
  );
};

export const SignerList: React.FC<MockProps> = ({beat}) => {
  const frame = useCurrentFrame();
  const visual = beat?.visual;
  const names = visual?.rows?.length ? visual.rows : ['Signer'];
  return (
    <Stage name="Signer portraits">
      <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
        <span style={{color: theme.muted}}><Glyph name="users" size={50}/></span>
        <Title>{visual?.badge ?? 'Wallet signers'}</Title>
      </div>
      <div style={{display: 'grid', gridTemplateColumns: `repeat(${Math.min(3, names.length)}, minmax(0, 1fr))`,
        gap: 18, marginTop: 38}}>
        {names.map((name, i) => {
          return <div key={`${i}-${name}`} style={{
            textAlign: 'center', opacity: fadeIn(frame, 6 + i * 5), paddingBottom: 8,
          }}>
            <svg aria-hidden="true" viewBox="0 0 100 100" style={{display: 'block', margin: '0 auto 15px',
              width: 'min(17cqw, 150px)', height: 'auto', borderRadius: '50%', background: theme.bg, border: `2px solid ${theme.glassBorder}`}}>
              <circle cx="50" cy="39" r="18" fill={theme.muted}/>
              <path d="M7 105c2-29 17-44 43-44s41 15 43 44" fill={theme.muted}/>
              <path d={['M26 95l14-17 10 10 10-10 14 17', 'M36 76l14 17 14-17', 'M29 90h42'][i % 3]}
                fill="none" stroke={theme.bg} strokeWidth="3" strokeLinejoin="round"/>
            </svg>
            <strong style={{fontSize: text.body}}>{name}</strong>
          </div>;
        })}
      </div>
    </Stage>
  );
};

export const InviteLink: React.FC<MockProps> = ({beat}) => {
  const visual = beat?.visual;
  return (
    <Stage name="Signer invitation" style={{padding: 0}}>
      <div style={{height: 12, background: `repeating-linear-gradient(130deg, ${theme.glassBorder} 0 23px, transparent 23px 42px)`}}/>
      <div style={{padding: 'clamp(24px, 5cqw, 44px)'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: 24}}>
          <div>
            <Label color={theme.muted}>Signer invitation</Label>
            <Title style={{marginTop: 10}}>{visual?.badge ?? 'Team treasury'}</Title>
          </div>
          <div style={{
            display: 'grid', placeItems: 'center', border: `4px dotted ${theme.mutedDim}`, flexShrink: 0,
            padding: 'clamp(8px, 2cqw, 18px)', color: theme.ink, rotate: '4deg',
          }}><Glyph name="mail" size="clamp(32px, 6cqw, 52px)"/></div>
        </div>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 18,
          borderTop: `2px solid ${theme.glassBorder}`, marginTop: 28, paddingTop: 26,
        }}>
          <div><Label color={theme.muted}>From</Label><Title style={{marginTop: 6}}>{visual?.rows?.[0] ?? 'Inviter'}</Title></div>
          <div style={{display: 'grid', placeItems: 'center', borderRadius: 100, padding: 14, color: theme.ink, background: theme.glass}}>
            <Glyph name="link" size={38}/>
          </div>
          <div style={{textAlign: 'right'}}><Label color={theme.muted}>To</Label><Title style={{marginTop: 6}}>{visual?.rows?.[1] ?? 'Co-signer'}</Title></div>
        </div>
      </div>
    </Stage>
  );
};
