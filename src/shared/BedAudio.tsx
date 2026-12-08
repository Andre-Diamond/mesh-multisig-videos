import React from 'react';
import {Audio} from '@remotion/media';
import {interpolate, staticFile} from 'remotion';

const FADE = 45;
const DEFAULT_PEAK = 0.55;

export const BedAudio: React.FC<{
  file: string;
  durationInFrames: number;
  peak?: number;
}> = ({file, durationInFrames, peak = DEFAULT_PEAK}) => (
  <Audio
    src={staticFile(`music/${file}`)}
    volume={(frame) => interpolate(
      frame,
      [0, FADE, durationInFrames - FADE - 1, durationInFrames - 1],
      [0, peak, peak, 0],
      {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
    )}
  />
);
