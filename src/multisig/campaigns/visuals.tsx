import React from 'react';
import {Img, staticFile} from 'remotion';
import {glassPanelStyle, theme} from '../../shared/theme';
import type {CampaignVisualKind} from './types';
import {AgentConsent, McpConnect} from './visuals/AgentMocks';
import {PendingTx, ThresholdRing} from './visuals/ApprovalMocks';
import {GovernanceBallot, StakeCertificate} from './visuals/GovernanceMocks';
import type {MockProps} from './visuals/MockStage';
import {HeroMark, InviteLink, SignerList, WalletSetup} from './visuals/WalletMocks';
import {DocumentRecord, TaskPayout, TokenFlow} from './visuals/RecordMocks';
import {TokenFlowCapture} from './visuals/TokenFlowCapture';
import {NotificationPrefs, VoteRecord, WalletImport} from './visuals/AccountMocks';
import {PoolDelegation, TreasuryChat, ScriptCollateral} from './visuals/TreasuryMocks';

// Product's public SignersPreview, cropped before export. See context/showcase.md.
const SignersPreview: React.FC<MockProps> = ({beat}) => (
  <figure style={{...glassPanelStyle, margin: 0, overflow: 'hidden', background: theme.bg, color: theme.ink}}>
    {beat?.visual?.badge && <figcaption style={{padding: '18px 22px 4px', fontSize: 36, fontWeight: 650}}>
      {beat.visual.badge}
    </figcaption>}
    <Img src={staticFile('showcase/signers-preview.png')} width={1032} height={748}
      alt="alice.ada and bob.cardano are verified; carol is pending."
      style={{display: 'block', width: '100%', height: 'auto'}}/>
  </figure>
);

const visualRegistry: Record<CampaignVisualKind, React.FC<MockProps>> = {
  'hero-mark': HeroMark,
  'threshold-ring': ThresholdRing,
  'signer-list': SignerList,
  'signers-preview': SignersPreview,
  'pending-tx': PendingTx,
  'governance-ballot': GovernanceBallot,
  'mcp-connect': McpConnect,
  'wallet-setup': WalletSetup,
  'invite-link': InviteLink,
  'stake-certificate': StakeCertificate,
  'agent-consent': AgentConsent,
  'document-record': DocumentRecord,
  'task-payout': TaskPayout,
  'token-flow': TokenFlow,
  'token-flow-capture': TokenFlowCapture,
  'notification-prefs': NotificationPrefs,
  'vote-record': VoteRecord,
  'wallet-import': WalletImport,
  'pool-delegation': PoolDelegation,
  'treasury-chat': TreasuryChat,
  'script-collateral': ScriptCollateral,
};

export const CampaignVisual: React.FC<MockProps & {kind: CampaignVisualKind}> = ({kind, beat}) => {
  const Mock = visualRegistry[kind];
  return <Mock beat={beat}/>;
};

export const visualKinds = Object.keys(visualRegistry) as CampaignVisualKind[];
