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
  payment: [662, 0, 329, 83],
  change: [646, 90, 345, 90],
  fee: [330, 167, 345, 131],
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

export const TokenFlowCapture: React.FC<MockProps> = ({beat}) => {
  const phase = beat?.visual?.phase;
  return <figure style={{...glassPanelStyle, margin: 0, overflow: 'hidden', background: theme.bg}}>
    {!phase && <View crop={shots.overview} alt="Full transaction map with wallet input, payment, change and network fee."/>}
    {phase === 'first' && <View pushIn crop={shots.input} alt="The shared wallet supplies a 10 ada input."/>}
    {phase === 'second' && <View pushIn crop={shots.payment} alt="5 ada goes to an external address."/>}
    {phase === 'result' && <>
      <View crop={shots.change} alt="4.822355 ada returns to the shared wallet as change."/>
      <div style={{borderTop: `2px solid ${theme.glassBorder}`}}>
        <View crop={shots.fee} alt="The network fee is 0.177645 ada."/>
      </div>
    </>}
  </figure>;
};
