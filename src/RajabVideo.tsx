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
    <AbsoluteFill>
      {/* Master Voiceover Audio at 100% normal speed */}
      <Audio src={staticFile('voiceover.mp3')} />

      {/* Warm cream paper texture background with moving dot grid */}
      <PaperBackground />

      {/* Scene 1: 00:00.0 – 00:11.6 */}
      <Sequence from={SCENE1_START} durationInFrames={SCENE1_DURATION} name="Scene 1 - Intro">
        <Scene1Intro />
      </Sequence>

      {/* Scene 2: 00:11.6 – 00:19.0 */}
      <Sequence from={SCENE2_START} durationInFrames={SCENE2_DURATION} name="Scene 2 - Meaning">
        <Scene2Meaning />
      </Sequence>

      {/* Scene 3: 00:19.0 – 00:26.5 */}
      <Sequence from={SCENE3_START} durationInFrames={SCENE3_DURATION} name="Scene 3 - Sanctity">
        <Scene3Sanctity />
      </Sequence>

      {/* Scene 4: 00:26.5 – 00:34.2 */}
      <Sequence from={SCENE4_START} durationInFrames={SCENE4_DURATION} name="Scene 4 - Growth">
        <Scene4Growth />
      </Sequence>

      {/* Scene 5: 00:34.2 – 00:43.0 */}
      <Sequence from={SCENE5_START} durationInFrames={SCENE5_DURATION} name="Scene 5 - Worship">
        <Scene5Worship />
      </Sequence>

      {/* Scene 6: 00:43.0 – 00:50.1 */}
      <Sequence from={SCENE6_START} durationInFrames={SCENE6_DURATION} name="Scene 6 - Outro">
        <Scene6Outro />
      </Sequence>

      {/* Frame-synced Arabic subtitles */}
      <SubtitleBar />

      {/* Minimal top progress bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          left: 0,
          height: 8,
          backgroundColor: 'rgba(30, 30, 30, 0.1)',
          zIndex: 70,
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
