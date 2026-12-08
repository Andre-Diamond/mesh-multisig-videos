import {Easing, interpolate} from 'remotion';

export const meshEase = Easing.bezier(0.22, 0.75, 0.18, 1);

// Scene-local and clamped: a signature resolves to a still reading position.
export const arrival = (frame: number, delay: number, frames: number) =>
  interpolate(frame, [delay, delay + frames], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: meshEase,
  });

export const fadeUp = (frame: number, delay: number, distance = 90) => ({
  opacity: interpolate(frame, [delay, delay + 38], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: meshEase,
  }),
  translate: interpolate(frame, [delay, delay + 52], [`0px ${distance}px`, '0px 0px'], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: meshEase,
  }),
});

export const fadeIn = (frame: number, delay: number, duration = 28) =>
  interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: meshEase,
  });
