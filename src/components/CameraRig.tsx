import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';

interface CameraRigProps {
  durationInFrames: number;
  zoomFrom?: number;
  zoomTo?: number;
  panXFrom?: number;
  panXTo?: number;
  panYFrom?: number;
  panYTo?: number;
  children: React.ReactNode;
}

/**
 * Smooth virtual camera wrapper so every scene stays subtly alive
 * with gentle Ken Burns zoom and parallax drift.
 */
export const CameraRig: React.FC<CameraRigProps> = ({
  durationInFrames,
  zoomFrom = 1.0,
  zoomTo = 1.045,
  panXFrom = 0,
  panXTo = 0,
  panYFrom = 6,
  panYTo = -6,
  children,
}) => {
  const frame = useCurrentFrame();
  const safeDuration = Math.max(2, durationInFrames);

  const scale = interpolate(frame, [0, safeDuration], [zoomFrom, zoomTo], {
    easing: Easing.inOut(Easing.sin),
    extrapolateRight: 'clamp',
  });
  const translateX = interpolate(frame, [0, safeDuration], [panXFrom, panXTo], {
    easing: Easing.inOut(Easing.sin),
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(frame, [0, safeDuration], [panYFrom, panYTo], {
    easing: Easing.inOut(Easing.sin),
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`,
        transformOrigin: '50% 48%',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
