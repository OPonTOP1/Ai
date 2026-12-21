import React from 'react';
import { Composition, staticFile } from 'remotion';
import { getAudioDurationInSeconds } from '@remotion/media-utils';
import { RajabVideo } from './RajabVideo';
import { BUFFER_FRAMES, FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from './constants';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="RajabVideo"
      component={RajabVideo}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      calculateMetadata={async () => {
        try {
          const durationInSeconds = await getAudioDurationInSeconds(
            staticFile('voiceover.mp3'),
          );
          return {
            durationInFrames: Math.ceil(durationInSeconds * FPS) + BUFFER_FRAMES,
          };
        } catch {
          return {
            durationInFrames: TOTAL_FRAMES,
          };
        }
      }}
    />
  );
};
