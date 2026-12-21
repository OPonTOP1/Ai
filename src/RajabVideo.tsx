import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { loadFont as loadCairo } from '@remotion/google-fonts/Cairo';
import { loadFont as loadAmiri } from '@remotion/google-fonts/Amiri';
import {
  COLORS,
  SCENE1_DURATION,
  SCENE1_START,
  SCENE2_DURATION,
  SCENE2_START,
  SCENE3_DURATION,
  SCENE3_START,
  SCENE4_DURATION,
  SCENE4_START,
  SCENE5_DURATION,
  SCENE5_START,
  SCENE6_DURATION,
  SCENE6_START,
} from './constants';
import { PaperBackground } from './components/Background';
import { SubtitleBar } from './components/SubtitleBar';
import { Scene1Intro } from './scenes/Scene1Intro';
import { Scene2Meaning } from './scenes/Scene2Meaning';
import { Scene3Sanctity } from './scenes/Scene3Sanctity';
import { Scene4Growth } from './scenes/Scene4Growth';
import { Scene5Worship } from './scenes/Scene5Worship';
import { Scene6Outro } from './scenes/Scene6Outro';

loadCairo('normal', {
  weights: ['700', '800', '900'],
  subsets: ['arabic', 'latin'],
});
loadAmiri('normal', {
  weights: ['700'],
  subsets: ['arabic'],
});

export const RajabVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progressPct = Math.min(100, (frame / Math.max(1, durationInFrames - 1)) * 100);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.paper, direction: 'rtl' }}>
      {/* Master Voiceover Audio at 100% volume and normal 1.0x speed */}
      <Audio src={staticFile('voiceover.mp3')} volume={1} playbackRate={1} />

      {/* Cinematic warm cream textured paper background with parallax motifs */}
      <PaperBackground />

      {/* Scene 1: 0% – 16% */}
      <Sequence from={SCENE1_START} durationInFrames={SCENE1_DURATION} name="Scene 1 - Intro">
        <Scene1Intro />
      </Sequence>

      {/* Scene 2: 16% – 32% */}
      <Sequence from={SCENE2_START} durationInFrames={SCENE2_DURATION} name="Scene 2 - Meaning">
        <Scene2Meaning />
      </Sequence>

      {/* Scene 3: 32% – 48% */}
      <Sequence from={SCENE3_START} durationInFrames={SCENE3_DURATION} name="Scene 3 - Sanctity">
        <Scene3Sanctity />
      </Sequence>

      {/* Scene 4: 48% – 65% */}
      <Sequence from={SCENE4_START} durationInFrames={SCENE4_DURATION} name="Scene 4 - Growth">
        <Scene4Growth />
      </Sequence>

      {/* Scene 5: 65% – 84% */}
      <Sequence from={SCENE5_START} durationInFrames={SCENE5_DURATION} name="Scene 5 - Worship">
        <Scene5Worship />
      </Sequence>

      {/* Scene 6: 84% – 100% + 15f buffer */}
      <Sequence from={SCENE6_START} durationInFrames={SCENE6_DURATION} name="Scene 6 - Outro">
        <Scene6Outro />
      </Sequence>

      {/* Synchronized Arabic kinetic subtitle bar */}
      <SubtitleBar />

      {/* Gold-emerald timeline progress bar at top edge */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          left: 0,
          height: 8,
          backgroundColor: 'rgba(15, 61, 62, 0.12)',
          zIndex: 80,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progressPct}%`,
            marginLeft: 'auto',
            background: `linear-gradient(90deg, ${COLORS.gold} 0%, ${COLORS.emerald} 100%)`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
