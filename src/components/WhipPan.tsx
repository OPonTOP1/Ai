import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';

interface WhipPanProps {
  durationInFrames: number;
  children: React.ReactNode;
  enterFrom?: 'right' | 'left' | 'none';
  exitTo?: 'left' | 'right' | 'none';
}

export const WhipPan: React.FC<WhipPanProps> = ({
  durationInFrames,
  children,
  enterFrom = 'right',
  exitTo = 'left',
}) => {
  const frame = useCurrentFrame();
  const TRANSITION = 12;

  let translateX = 0;
  let skewX = 0;
  let opacity = 1;

  if (enterFrom !== 'none' && frame < TRANSITION) {
    const dir = enterFrom === 'right' ? 1 : -1;
    translateX = interpolate(frame, [0, TRANSITION], [dir * 1920, 0], {
      easing: Easing.out(Easing.cubic),
      extrapolateRight: 'clamp',
    });
    skewX = interpolate(frame, [0, TRANSITION], [dir * -8, 0], {
      easing: Easing.out(Easing.cubic),
      extrapolateRight: 'clamp',
    });
    opacity = interpolate(frame, [0, 5], [0.15, 1], {
      extrapolateRight: 'clamp',
    });
  } else if (exitTo !== 'none' && frame > durationInFrames - TRANSITION) {
    const dir = exitTo === 'left' ? -1 : 1;
    const t = frame - (durationInFrames - TRANSITION);
    translateX = interpolate(t, [0, TRANSITION], [0, dir * 1920], {
      easing: Easing.in(Easing.cubic),
      extrapolateLeft: 'clamp',
    });
    skewX = interpolate(t, [0, TRANSITION], [0, dir * 8], {
      easing: Easing.in(Easing.cubic),
      extrapolateLeft: 'clamp',
    });
    opacity = interpolate(t, [TRANSITION - 4, TRANSITION], [1, 0.15], {
      extrapolateLeft: 'clamp',
    });
  }

  return (
    <AbsoluteFill
      style={{
        transform: `translateX(${translateX}px) skewX(${skewX}deg)`,
        opacity,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
