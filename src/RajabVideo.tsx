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
} from './constants';
import { PaperBackground } from './components/Background';
import { Scene1Intro } from './scenes/Scene1Intro';
import { Scene2Meaning } from './scenes/Scene2Meaning';
import { Scene3Sequence } from './scenes/Scene3Sequence';
import { Scene4Outro } from './scenes/Scene4Outro';

// Load Arabic Google Fonts cleanly before rendering frames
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
    <AbsoluteFill>
      {/* Master Voiceover Audio at 100% normal speed */}
      <Audio src={staticFile('voiceover.mp3')} />

      {/* Warm cream paper texture background with moving dot grid */}
      <PaperBackground />

      {/* Scene 1: 0% to 18% */}
      <Sequence from={SCENE1_START} durationInFrames={SCENE1_DURATION} name="Scene 1 - Intro">
        <Scene1Intro />
      </Sequence>

      {/* Scene 2: 18% to 35% */}
      <Sequence from={SCENE2_START} durationInFrames={SCENE2_DURATION} name="Scene 2 - Meaning">
        <Scene2Meaning />
      </Sequence>

      {/* Scene 3: 35% to 82% */}
      <Sequence
        from={SCENE3_START}
        durationInFrames={SCENE3_DURATION}
        name="Scene 3 - Storytelling Sequence"
      >
        <Scene3Sequence />
      </Sequence>

      {/* Scene 4: 82% to 100% */}
      <Sequence from={SCENE4_START} durationInFrames={SCENE4_DURATION} name="Scene 4 - Outro">
        <Scene4Outro />
      </Sequence>

      {/* Minimal top progress bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          left: 0,
          height: 8,
          backgroundColor: 'rgba(30, 30, 30, 0.1)',
          zIndex: 50,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progressPct}%`,
            marginLeft: 'auto',
            backgroundColor: COLORS.emerald,
            borderRadius: '0 0 0 6px',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
