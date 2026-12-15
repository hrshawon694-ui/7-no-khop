import React from 'react';
import {Composition} from 'remotion';
import {Video} from './Video';
import {TOTAL_FRAMES} from './data/meta';
import {FPS, W, H} from './lib/time';

export const RemotionRoot: React.FC = () => (
  <Composition id="Story" component={Video} durationInFrames={TOTAL_FRAMES} fps={FPS} width={W} height={H} />
);
