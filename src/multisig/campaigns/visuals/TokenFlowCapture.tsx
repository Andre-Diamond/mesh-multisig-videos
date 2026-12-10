import React from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';
import {glassPanelStyle, theme} from '../../../shared/theme';
import {arrival} from '../../components/motion';
import type {MockProps} from './MockStage';

// Coordinates in the original PNG. Keep the whole diagram for orientation;
// all close-ups come from those same pixels, not redrawn transaction data.
const width = 991, height = 298;
type Crop = readonly [x: number, y: number, w: number, h: number];
const shots = {
  overview: [0, 0, width, height],
  input: [10, 40, 335, 92],
  outputs: [382, 0, width - 382, height],
} satisfies Record<string, Crop>;

const View: React.FC<{crop: Crop; alt: string; pushIn?: boolean}> = ({crop: [x, y, w, h], alt, pushIn}) => {
  const progress = arrival(useCurrentFrame(), 2, 28);
  const scale = pushIn ? .87 + .13 * progress : 1;
  // Start a little wider, keeping the camera inside the image at both edges.
  const left = Math.max(0, Math.min(width - w / scale, x + (w - w / scale) / 2));
  const top = Math.max(0, Math.min(height - h / scale, y + (h - h / scale) / 2));
  return <div style={{position: 'relative', width: '100%', aspectRatio: `${w} / ${h}`, overflow: 'hidden'}}>
    <Img src={staticFile('showcase/token-flow-history.png')} alt={alt} style={{
      position: 'absolute', width: `${100 * width * scale / w}%`, maxWidth: 'none', height: 'auto',
      left: `${-100 * left * scale / w}%`, top: `${-100 * top * scale / h}%`,
    }}/>
  </div>;
};

// Hold the camera still across steps 2 and 3. Only the emphasis changes;
// the viewer can trace each connection back to the same transaction node.
const OutputBranches: React.FC<{showChange: boolean}> = ({showChange}) => {
  const frame = useCurrentFrame();
  const outline = (x: number, y: number, w: number, h: number, delay: number, stroke: string) => (
    <rect x={x} y={y} width={w} height={h} rx={8} fill="none" stroke={stroke} strokeWidth={2}
      pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - arrival(frame, delay, 22)}/>
  );
  return <div style={{position: 'relative'}}>
    <View crop={shots.outputs} alt="The transaction sends 5 ada to an external address, returns 4.822355 ada to the shared wallet as change, and pays a 0.177645 ada network fee."/>
    <svg aria-hidden viewBox={shots.outputs.join(' ')} style={{position: 'absolute', inset: 0,
      width: '100%', height: '100%', pointerEvents: 'none'}}>
      {showChange ? <>
        {outline(652, 98, 326, 73, 0, theme.ink)}
        {outline(447, 177, 108, 118, 18, theme.muted)}
      </> : outline(670, 9, 308, 65, 0, theme.ink)}
    </svg>
  </div>;
};

export const TokenFlowCapture: React.FC<MockProps> = ({beat}) => {
  const phase = beat?.visual?.phase;
  return <figure style={{...glassPanelStyle, margin: 0, overflow: 'hidden', background: theme.bg}}>
    {!phase && <View crop={shots.overview} alt="Full transaction map with wallet input, payment, change and network fee."/>}
    {phase === 'first' && <View pushIn crop={shots.input} alt="The shared wallet supplies a 10 ada input."/>}
    {(phase === 'second' || phase === 'result') && <OutputBranches showChange={phase === 'result'}/>}
  </figure>;
};
