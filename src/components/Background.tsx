import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { COLORS } from '../constants';

interface BackgroundProps {
  tint?: string;
}

const GeometricStar: React.FC<{
  size: number;
  color: string;
  opacity?: number;
  rotation?: number;
}> = React.memo(({ size, color, opacity = 0.14, rotation = 0 }) => (
  <svg
    width={size}
    height={size}
    viewBox="-100 -100 200 200"
    style={{ transform: `rotate(${rotation}deg)`, opacity }}
  >
    <rect x="-56" y="-56" width="112" height="112" fill="none" stroke={color} strokeWidth="3.5" />
    <rect
      x="-56"
      y="-56"
      width="112"
      height="112"
      fill="none"
      stroke={color}
      strokeWidth="3.5"
      transform="rotate(45)"
    />
    <circle cx="0" cy="0" r="24" fill="none" stroke={color} strokeWidth="2.5" />
    <circle cx="0" cy="0" r="6" fill={color} />
  </svg>
));

export const PaperBackground: React.FC<BackgroundProps> = React.memo(({ tint }) => {
  const frame = useCurrentFrame();

  // Gentle parallax grid drift
  const offsetX = (frame * 0.4) % 52;
  const offsetY = (frame * 0.25) % 52;

  // Continuous slow rotation & breathing for geometric ornaments
  const rotSlow = frame * 0.08;
  const floatA = Math.sin(frame / 48) * 10;
  const floatB = Math.cos(frame / 54) * 12;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: tint ?? COLORS.paper,
        overflow: 'hidden',
      }}
    >
      {/* Subtle drifting editorial dot grid */}
      <div
        style={{
          position: 'absolute',
          inset: -64,
          backgroundImage: `radial-gradient(${COLORS.gridDot} 1.8px, transparent 1.8px)`,
          backgroundSize: '52px 52px',
          backgroundPosition: `${offsetX}px ${offsetY}px`,
          opacity: 0.72,
        }}
      />

      {/* Warm textured vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(255,253,248,0.35) 0%, rgba(212,175,55,0.06) 60%, rgba(15,61,62,0.11) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Rotating Islamic geometric star watermarks (parallax corners) */}
      <div style={{ position: 'absolute', top: -110 + floatA, right: -110 }}>
        <GeometricStar size={380} color={COLORS.emerald} opacity={0.09} rotation={rotSlow} />
      </div>
      <div style={{ position: 'absolute', bottom: -120 + floatB, left: -120 }}>
        <GeometricStar size={420} color={COLORS.gold} opacity={0.14} rotation={-rotSlow * 0.8} />
      </div>

      {/* Subtle warm accent floating shapes */}
      <div
        style={{
          position: 'absolute',
          top: 90 + floatB * 0.5,
          left: 86,
          width: 46,
          height: 46,
          borderRadius: 10,
          backgroundColor: COLORS.mustard,
          border: `2.5px solid ${COLORS.ink}`,
          transform: `rotate(${22 + Math.sin(frame / 60) * 6}deg)`,
          opacity: 0.32,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 130 + floatA * 0.6,
          right: 84,
          width: 34,
          height: 34,
          borderRadius: '50%',
          backgroundColor: COLORS.coral,
          border: `2.5px solid ${COLORS.ink}`,
          opacity: 0.28,
        }}
      />

      {/* Crisp double ornamental frame */}
      <div
        style={{
          position: 'absolute',
          inset: 22,
          border: `2px solid rgba(212, 175, 55, 0.42)`,
          borderRadius: 24,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 30,
          border: `1.5px dashed rgba(15, 61, 62, 0.16)`,
          borderRadius: 18,
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
});
