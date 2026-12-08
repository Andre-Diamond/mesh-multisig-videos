import {mkdirSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const videos = [
  ['01', 'ProductIntro', 'product-intro'],
  ['02', 'QuorumExplainer', 'quorum-explainer'],
  ['03', 'CreateWallet', 'create-wallet'],
  ['04', 'InviteSigners', 'invite-signers'],
  ['05', 'PendingTx', 'pending-tx'],
  ['06', 'GovernanceVote', 'governance-vote'],
  ['07', 'DRepStake', 'drep-stake'],
  ['08', 'McpAgents', 'mcp-agents'],
  ['09', 'GettingStarted', 'getting-started'],
  ['10', 'ConnectMcp', 'connect-mcp'],
];

const readOption = (name) => {
  const value = process.argv.find((argument) => argument.startsWith(`--${name}=`));
  return value ? value.slice(name.length + 3) : null;
};

const parseNumbers = (value) =>
  value
    .split(',')
    .map((number) => number.trim())
    .filter(Boolean)
    .map((number) => number.padStart(2, '0'));

const selectedNumbers = readOption('numbers')
  ? new Set(parseNumbers(readOption('numbers')))
  : null;

const selected = videos.filter(([number]) =>
  selectedNumbers ? selectedNumbers.has(number) : true,
);

if (selected.length === 0) {
  throw new Error('No videos matched --numbers filter');
}

for (const [number, slug, fileSlug] of selected) {
  const compositionId = `Multisig-${number}-${slug}`;
  const output = join(root, 'out', 'multisig', 'videos', `${number}-${fileSlug}.mp4`);
  mkdirSync(dirname(output), {recursive: true});
  console.log(`Rendering ${compositionId} → ${output}`);
  const result = spawnSync(
    'npx',
    ['remotion', 'render', 'src/index.ts', compositionId, output],
    {cwd: root, stdio: 'inherit', shell: true},
  );
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

console.log(`Done. Rendered ${selected.length} video(s).`);
