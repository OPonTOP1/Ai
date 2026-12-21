import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { COLORS } from '../constants';

interface BackgroundProps {
  tint?: string;
}

export const PaperBackground: React.FC<BackgroundProps> = React.memo(({ tint }) => {
  const frame = useCurrentFrame();

  // Subtle diagonal moving grid dots
  const offsetX = (frame * 0.45) % 48;
  const offsetY = (frame * 0.3) % 48;

  // Gentle breathing motion for decorative paper cutouts
  const floatA = Math.sin(frame / 45) * 10;
  const floatB = Math.cos(frame / 52) * 12;
  const rotA = Math.sin(frame / 70) * 3;
  const rotB = Math.cos(frame / 65) * 4;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: tint ?? COLORS.paper,
        overflow: 'hidden',
      }}
    >
      {/* Subtle moving dot grid */}
      <div
        style={{
          position: 'absolute',
          inset: -60,
          backgroundImage: `radial-gradient(${COLORS.gridDot} 2.2px, transparent 2.2px)`,
          backgroundSize: '48px 48px',
          backgroundPosition: `${offsetX}px ${offsetY}px`,
          opacity: 0.78,
        }}
      />

      {/* Soft paper grain vignette (lightweight CSS gradient) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 50%, rgba(255,253,249,0.25) 0%, rgba(226,216,198,0.28) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Decorative hand-drawn paper cutouts (corners) */}
      <div
        style={{
          position: 'absolute',
          top: -70 + floatA,
          left: -70,
          width: 240,
          height: 240,
          borderRadius: '44% 56% 52% 48%',
          backgroundColor: COLORS.mustardSoft,
          border: `4px solid ${COLORS.ink}`,
          transform: `rotate(${-14 + rotA}deg)`,
          opacity: 0.85,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -85 + floatB,
          right: -60,
          width: 270,
          height: 220,
          borderRadius: '58% 42% 48% 52%',
          backgroundColor: COLORS.emeraldSoft,
          border: `4px solid ${COLORS.ink}`,
          transform: `rotate(${12 + rotB}deg)`,
          opacity: 0.85,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 64 + floatB * 0.5,
          right: 72,
          width: 48,
          height: 48,
          borderRadius: 12,
          backgroundColor: COLORS.coralSoft,
          border: `3px solid ${COLORS.ink}`,
          transform: `rotate(${18 - rotA}deg)`,
          opacity: 0.7,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 78 + floatA * 0.6,
          left: 88,
          width: 36,
          height: 36,
          borderRadius: '50%',
          backgroundColor: COLORS.mustardSoft,
          border: `3px solid ${COLORS.ink}`,
          opacity: 0.75,
        }}
      />

      {/* Outer subtle sketchbook border frame */}
      <div
        style={{
          position: 'absolute',
          inset: 28,
          border: `2px dashed rgba(30, 30, 30, 0.14)`,
          borderRadius: 28,
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
});
