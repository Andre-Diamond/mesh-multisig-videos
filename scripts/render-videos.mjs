import {mkdirSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {films} from '../src/multisig/campaigns/catalog.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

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

const selected = Object.values(films).filter(({number}) =>
  selectedNumbers ? selectedNumbers.has(number) : true,
);

if (selected.length === 0) {
  throw new Error('No videos matched --numbers filter');
}

for (const {id: compositionId, outName} of selected) {
  const output = join(root, 'out', 'multisig', 'videos', `${outName}.mp4`);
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
