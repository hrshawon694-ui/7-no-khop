import React, {FC} from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {scenes} from './data/scenes';
import {PART2_START, TOTAL_FRAMES} from './data/meta';
import {FPS, SceneCtx, T, sc} from './lib/time';
import {FONT} from './ui/Overlay';
import {S1, S2, S3, S4, S5} from './scenes/scenes1';
import {S6, S7, S8, S9, S10} from './scenes/scenes2';
import {S11, S12, S13, S14, S15, S16} from './scenes/scenes3';

const COMP: Record<number, FC> = {1: S1, 2: S2, 3: S3, 4: S4, 5: S5, 6: S6, 7: S7, 8: S8, 9: S9, 10: S10, 11: S11, 12: S12, 13: S13, 14: S14, 15: S15, 16: S16};

// ambient drone is muted while the compressor is "dead" (scene 6 → scene 7, and scene 12)
const SILENT: [number, number][] = [
  [T(6, 'কম্প্রেসর'), sc(7).s + 0.6],
  [T(12, 'তিনটা সতেরো'), T(12, 'আবার চালু হলো')],
];

export const Video: FC = () => {
  const p2 = Math.round(PART2_START * FPS);
  return (
    <AbsoluteFill style={{background: '#000', fontFamily: FONT}}>
      <Sequence from={0} durationInFrames={p2 + 5}>
        <Audio src={staticFile('voice1.mp3')} volume={1} />
      </Sequence>
      <Sequence from={p2}>
        <Audio src={staticFile('voice2.mp3')} volume={1} />
      </Sequence>
      <Audio src={staticFile('sfx/drone.wav')} loop volume={(f: number) => (SILENT.some(([a, b]) => f / FPS >= a && f / FPS < b) ? 0 : 0.07)} />
      {scenes.map((s, i) => {
        const from = Math.round(s.s * FPS);
        const end = i === scenes.length - 1 ? TOTAL_FRAMES : Math.round(scenes[i + 1].s * FPS);
        const C = COMP[s.id];
        return (
          <Sequence key={s.id} from={from} durationInFrames={end - from}>
            <SceneCtx.Provider value={{id: s.id, from, s: s.s, e: s.e}}>
              <C />
            </SceneCtx.Provider>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
