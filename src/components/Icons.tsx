import React from 'react';
import { COLORS } from '../constants';

interface IconProps {
  size?: number;
  style?: React.CSSProperties;
}

export const CrescentMoonIcon: React.FC<IconProps> = React.memo(({ size = 180, style }) => (
  <svg width={size} height={size} viewBox="0 0 180 180" fill="none" style={style}>
    {/* Soft glow halo ring (flat vector, no heavy blur filter) */}
    <circle cx="90" cy="90" r="78" fill={COLORS.mustardSoft} opacity="0.85" />
    <circle cx="90" cy="90" r="64" fill="#FDE68A" opacity="0.7" />
    {/* Crescent */}
    <path
      d="M110 30C78 30 52 56 52 88C52 120 78 146 110 146C125 146 139 140 149 130C138 134 126 136 114 132C88 124 73 97 81 71C86 55 98 42 114 36C120 34 127 32 134 32C126 31 118 30 110 30Z"
      fill={COLORS.mustard}
      stroke={COLORS.ink}
      strokeWidth="6"
      strokeLinejoin="round"
    />
    {/* Accent star */}
    <path
      d="M132 54L136.5 64.5L147 69L136.5 73.5L132 84L127.5 73.5L117 69L127.5 64.5L132 54Z"
      fill={COLORS.card}
      stroke={COLORS.ink}
      strokeWidth="4.5"
      strokeLinejoin="round"
    />
  </svg>
));

export const CalendarIcon: React.FC<IconProps> = React.memo(({ size = 96, style }) => (
  <svg width={size} height={size} viewBox="0 0 96 96" fill="none" style={style}>
    <rect x="10" y="18" width="76" height="68" rx="14" fill={COLORS.card} stroke={COLORS.ink} strokeWidth="5" />
    <path d="M10 34C10 25.1634 17.1634 18 26 18H70C78.8366 18 86 25.1634 86 34V40H10V34Z" fill={COLORS.coral} stroke={COLORS.ink} strokeWidth="5" />
    <line x1="30" y1="8" x2="30" y2="26" stroke={COLORS.ink} strokeWidth="6" strokeLinecap="round" />
    <line x1="66" y1="8" x2="66" y2="26" stroke={COLORS.ink} strokeWidth="6" strokeLinecap="round" />
    <circle cx="32" cy="56" r="6" fill={COLORS.emerald} stroke={COLORS.ink} strokeWidth="3.5" />
    <circle cx="48" cy="56" r="6" fill={COLORS.mustard} stroke={COLORS.ink} strokeWidth="3.5" />
    <circle cx="64" cy="56" r="6" fill={COLORS.inkMuted} />
    <circle cx="32" cy="72" r="5" fill={COLORS.inkMuted} opacity="0.5" />
    <circle cx="48" cy="72" r="5" fill={COLORS.inkMuted} opacity="0.5" />
  </svg>
));

export const MagnifyingGlassIcon: React.FC<IconProps> = React.memo(({ size = 140, style }) => (
  <svg width={size} height={size} viewBox="0 0 140 140" fill="none" style={style}>
    <line x1="92" y1="92" x2="126" y2="126" stroke={COLORS.ink} strokeWidth="14" strokeLinecap="round" />
    <line x1="92" y1="92" x2="126" y2="126" stroke={COLORS.mustard} strokeWidth="6" strokeLinecap="round" />
    <circle cx="58" cy="58" r="42" fill={COLORS.skySoft} fillOpacity="0.55" stroke={COLORS.ink} strokeWidth="7" />
    <path d="M36 44C40 34 50 28 62 28" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
  </svg>
));

export const PeaceShieldIcon: React.FC<IconProps> = React.memo(({ size = 140, style }) => (
  <svg width={size} height={size} viewBox="0 0 140 140" fill="none" style={style}>
    <path
      d="M70 12L22 30V68C22 98 42 120 70 130C98 120 118 98 118 68V30L70 12Z"
      fill={COLORS.emerald}
      stroke={COLORS.ink}
      strokeWidth="6"
      strokeLinejoin="round"
    />
    <path
      d="M70 24L32 38V68C32 91 48 110 70 119C92 110 108 91 108 68V38L70 24Z"
      fill={COLORS.emeraldSoft}
      stroke={COLORS.ink}
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    {/* Check / Peace mark */}
    <path
      d="M50 70L64 84L92 54"
      stroke={COLORS.ink}
      strokeWidth="8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
));

export const ScalesOfDeedsIcon: React.FC<{ size?: number; tiltDeg?: number; style?: React.CSSProperties }> =
  React.memo(({ size = 240, tiltDeg = 0, style }) => (
    <svg width={size} height={size} viewBox="0 0 240 220" fill="none" style={style}>
      {/* Base */}
      <rect x="70" y="190" width="100" height="18" rx="9" fill={COLORS.mustard} stroke={COLORS.ink} strokeWidth="5" />
      <rect x="112" y="42" width="16" height="150" rx="6" fill={COLORS.ink} />
      <circle cx="120" cy="40" r="14" fill={COLORS.mustard} stroke={COLORS.ink} strokeWidth="5" />

      {/* Rotating beam and pans */}
      <g transform={`rotate(${tiltDeg} 120 56)`}>
        <rect x="34" y="49" width="172" height="14" rx="7" fill={COLORS.emerald} stroke={COLORS.ink} strokeWidth="5" />

        {/* Left pan */}
        <line x1="50" y1="62" x2="28" y2="128" stroke={COLORS.ink} strokeWidth="4" strokeLinecap="round" />
        <line x1="50" y1="62" x2="72" y2="128" stroke={COLORS.ink} strokeWidth="4" strokeLinecap="round" />
        <path d="M18 128C18 148 82 148 82 128H18Z" fill={COLORS.mustard} stroke={COLORS.ink} strokeWidth="5" strokeLinejoin="round" />

        {/* Right pan */}
        <line x1="190" y1="62" x2="168" y2="128" stroke={COLORS.ink} strokeWidth="4" strokeLinecap="round" />
        <line x1="190" y1="62" x2="212" y2="128" stroke={COLORS.ink} strokeWidth="4" strokeLinecap="round" />
        <path d="M158 128C158 148 222 148 222 128H158Z" fill={COLORS.coral} stroke={COLORS.ink} strokeWidth="5" strokeLinejoin="round" />
      </g>
    </svg>
  ));

export const SeedIcon: React.FC<IconProps> = React.memo(({ size = 120, style }) => (
  <svg width={size} height={size} viewBox="0 0 120 120" fill="none" style={style}>
    {/* Soil mound */}
    <path d="M16 94C28 70 92 70 104 94H16Z" fill="#A16207" stroke={COLORS.ink} strokeWidth="5" strokeLinejoin="round" />
    {/* Seed */}
    <path
      d="M60 36C44 48 44 70 60 80C76 70 76 48 60 36Z"
      fill={COLORS.mustard}
      stroke={COLORS.ink}
      strokeWidth="5"
      strokeLinejoin="round"
    />
    {/* Tiny sprout tip */}
    <path d="M60 36C60 22 72 16 80 18C78 28 70 34 60 36Z" fill={COLORS.emerald} stroke={COLORS.ink} strokeWidth="4" strokeLinejoin="round" />
  </svg>
));

export const SproutWaterIcon: React.FC<IconProps> = React.memo(({ size = 120, style }) => (
  <svg width={size} height={size} viewBox="0 0 120 120" fill="none" style={style}>
    {/* Water drops */}
    <path d="M36 18C36 18 24 32 24 40C24 46.6 29.4 52 36 52C42.6 52 48 46.6 48 40C48 32 36 18 36 18Z" fill="#38BDF8" stroke={COLORS.ink} strokeWidth="4.5" strokeLinejoin="round" />
    <path d="M84 14C84 14 75 25 75 31C75 36 79 40 84 40C89 40 93 36 93 31C93 25 84 14 84 14Z" fill="#38BDF8" stroke={COLORS.ink} strokeWidth="4" strokeLinejoin="round" />
    {/* Stem */}
    <path d="M60 96V52" stroke={COLORS.ink} strokeWidth="7" strokeLinecap="round" />
    {/* Leaves */}
    <path d="M60 72C40 72 30 58 34 46C48 46 58 56 60 72Z" fill={COLORS.emerald} stroke={COLORS.ink} strokeWidth="4.5" strokeLinejoin="round" />
    <path d="M60 64C80 64 90 50 86 38C72 38 62 48 60 64Z" fill="#34D399" stroke={COLORS.ink} strokeWidth="4.5" strokeLinejoin="round" />
    {/* Soil */}
    <path d="M26 98C36 84 84 84 94 98H26Z" fill="#A16207" stroke={COLORS.ink} strokeWidth="5" strokeLinejoin="round" />
  </svg>
));

export const FruitTreeIcon: React.FC<IconProps> = React.memo(({ size = 120, style }) => (
  <svg width={size} height={size} viewBox="0 0 120 120" fill="none" style={style}>
    {/* Trunk */}
    <rect x="50" y="68" width="20" height="36" rx="6" fill="#B45309" stroke={COLORS.ink} strokeWidth="5" />
    {/* Canopy */}
    <circle cx="60" cy="46" r="30" fill={COLORS.emerald} stroke={COLORS.ink} strokeWidth="5" />
    <circle cx="38" cy="56" r="18" fill={COLORS.emerald} stroke={COLORS.ink} strokeWidth="5" />
    <circle cx="82" cy="56" r="18" fill={COLORS.emerald} stroke={COLORS.ink} strokeWidth="5" />
    {/* Clean cover circles to unify interior */}
    <circle cx="60" cy="48" r="24" fill={COLORS.emerald} />
    {/* Golden/coral fruits */}
    <circle cx="48" cy="40" r="7" fill={COLORS.mustard} stroke={COLORS.ink} strokeWidth="3.5" />
    <circle cx="72" cy="44" r="7" fill={COLORS.coral} stroke={COLORS.ink} strokeWidth="3.5" />
    <circle cx="58" cy="58" r="7" fill={COLORS.mustard} stroke={COLORS.ink} strokeWidth="3.5" />
    <circle cx="36" cy="58" r="6" fill={COLORS.coral} stroke={COLORS.ink} strokeWidth="3.5" />
    <circle cx="84" cy="58" r="6" fill={COLORS.mustard} stroke={COLORS.ink} strokeWidth="3.5" />
  </svg>
));

export const SupplicationHandsIcon: React.FC<IconProps> = React.memo(({ size = 110, style }) => (
  <svg width={size} height={size} viewBox="0 0 110 110" fill="none" style={style}>
    {/* Radiance lines */}
    <line x1="55" y1="10" x2="55" y2="24" stroke={COLORS.mustard} strokeWidth="6" strokeLinecap="round" />
    <line x1="28" y1="22" x2="36" y2="33" stroke={COLORS.mustard} strokeWidth="6" strokeLinecap="round" />
    <line x1="82" y1="22" x2="74" y2="33" stroke={COLORS.mustard} strokeWidth="6" strokeLinecap="round" />
    {/* Left hand */}
    <path
      d="M52 84V44C52 38 44 38 44 44V58L32 50C26 46 21 53 26 59L40 78C43 83 47 86 52 86Z"
      fill={COLORS.mustardSoft}
      stroke={COLORS.ink}
      strokeWidth="4.5"
      strokeLinejoin="round"
    />
    {/* Right hand */}
    <path
      d="M58 84V44C58 38 66 38 66 44V58L78 50C84 46 89 53 84 59L70 78C67 83 63 86 58 86Z"
      fill={COLORS.mustardSoft}
      stroke={COLORS.ink}
      strokeWidth="4.5"
      strokeLinejoin="round"
    />
    <rect x="34" y="86" width="42" height="12" rx="6" fill={COLORS.emerald} stroke={COLORS.ink} strokeWidth="4.5" />
  </svg>
));

export const StarDoodleIcon: React.FC<{ size?: number; color?: string; style?: React.CSSProperties }> =
  React.memo(({ size = 48, color = COLORS.mustard, style }) => (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" style={style}>
      <path
        d="M30 4L36.5 23.5L56 30L36.5 36.5L30 56L23.5 36.5L4 30L23.5 23.5L30 4Z"
        fill={color}
        stroke={COLORS.ink}
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
    </svg>
  ));

export const CheckCircleIcon: React.FC<IconProps> = React.memo(({ size = 56, style }) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none" style={style}>
    <circle cx="28" cy="28" r="24" fill={COLORS.emerald} stroke={COLORS.ink} strokeWidth="4.5" />
    <path d="M17 28.5L24.5 36L39.5 20.5" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
));
