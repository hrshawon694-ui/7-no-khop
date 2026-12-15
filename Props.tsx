import React, {FC} from 'react';
import {useCurrentFrame} from 'remotion';
import {Character} from './Character';
const O = '#222222';

export const Jeep: FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const f = useCurrentFrame();
  const red = Math.floor(f / 6) % 2 === 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={300} ry={16} fill="rgba(0,0,0,.3)" />
      <rect x={-280} y={-170} width={560} height={110} rx={22} fill="#f2f4f6" stroke={O} strokeWidth={5} />
      <path d="M-190 -170 L-130 -260 H90 L170 -170Z" fill="#f2f4f6" stroke={O} strokeWidth={5} />
      <path d="M-160 -176 L-118 -246 H-10 V-176Z M10 -176 V-246 H80 L140 -176Z" fill="#8fd0f0" stroke={O} strokeWidth={4} />
      <rect x={-280} y={-120} width={560} height={26} fill="#2a5db0" />
      <text x={0} y={-100} textAnchor="middle" fontSize={26} fontWeight={800} fill="#fff">পুলিশ</text>
      <rect x={-40} y={-284} width={80} height={26} rx={8} fill={red ? '#e03030' : '#3070e0'} stroke={O} strokeWidth={4} />
      <circle cx={-90} cy={-40} r={46} fill="#222" stroke={O} strokeWidth={5} /><circle cx={-90} cy={-40} r={20} fill="#aaa" />
      <circle cx={100} cy={-40} r={46} fill="#222" stroke={O} strokeWidth={5} /><circle cx={100} cy={-40} r={20} fill="#aaa" />
      <rect x={262} y={-150} width={26} height={26} rx={6} fill="#ffe46a" stroke={O} strokeWidth={3} />
      <path d="M288 -140 L520 -190 V-90Z" fill="#ffe46a" opacity={0.18} />
    </g>
  );
};

/** Steel tray with a lying body, sliding out of the wall (out 0..1). */
export const TrayCorpse: FC<{out: number; cx?: number; slab?: number; s?: number; talk?: boolean; tear?: boolean; cloth?: number; wet?: number; sheet?: number; eyesClosed?: boolean; plain?: boolean}> = ({out, cx = 540, slab = 1235, s = 1.7, talk, tear, cloth = 0, wet = 0, sheet = 0, eyesClosed, plain}) => {
  if (out <= 0.001) return null;
  const k = 0.55 + 0.45 * out;
  const hx = cx + 145 * s, hy = slab - 75 * s;
  return (
    <g transform={`translate(0 ${-(1 - out) * 520}) translate(${cx} ${slab}) scale(${k}) translate(${-cx} ${-slab})`}>
      <rect x={cx - 450} y={slab + 8} width={900} height={64} rx={10} fill="rgba(0,0,0,.35)" />
      <rect x={cx - 450} y={slab} width={900} height={46} rx={10} fill="#b9c6cb" stroke={O} strokeWidth={5} />
      <rect x={cx - 450} y={slab} width={900} height={12} rx={6} fill="#e8f0f2" opacity={0.7} />
      {plain ? (
        <g>
          <path d={`M${cx - 380} ${slab} Q${cx - 380} ${slab - 120} ${cx - 300} ${slab - 120} H${cx + 160} Q${cx + 300} ${slab - 240} ${cx + 380} ${slab - 130} Q${cx + 400} ${slab - 20} ${cx + 380} ${slab}Z`} fill="#f6f6f2" stroke={O} strokeWidth={5} />
        </g>
      ) : (
        <Character kind="corpse" x={cx} y={slab + 145 * s} s={s} rot={90} bob={0} shadow={false} talk={talk} tear={tear} eyesClosed={eyesClosed} arms={[2, 2]} />
      )}
      {sheet > 0 ? <rect x={cx - 390 - (1 - sheet) * 150} y={slab - 150 * s * 0.75 + (1 - sheet) * 90} width={400} height={150 * s * 0.75 + 30} rx={22} fill="#f7f7f4" stroke={O} strokeWidth={5} /> : null}
      {cloth > 0 ? (
        <g transform={`translate(0 ${-(1 - cloth) * 320})`} opacity={Math.min(1, cloth * 2)}>
          <rect x={hx - 78 * s} y={hy - 84 * s} width={160 * s} height={168 * s} rx={24} fill="#141414" stroke={O} strokeWidth={5} />
          {wet > 0 ? [-1, 1].map((d) => <ellipse key={d} cx={hx + 7 * s} cy={hy + d * 27 * s} rx={16 * s} ry={20 * s} fill="#2c3946" opacity={wet} stroke="#5d7488" strokeWidth={3} />) : null}
        </g>
      ) : null}
    </g>
  );
};

export const Broom: FC = () => (
  <g>
    <line x1={0} y1={-260} x2={14} y2={170} stroke={O} strokeWidth={14} strokeLinecap="round" />
    <line x1={0} y1={-260} x2={14} y2={170} stroke="#9a7040" strokeWidth={8} strokeLinecap="round" />
    <path d="M-22 170 L50 170 L74 244 L-48 244Z" fill="#d6b45a" stroke={O} strokeWidth={4} />
  </g>
);
export const PhoneProp: FC = () => (
  <g transform="rotate(-8)"><rect x={-15} y={-34} width={30} height={56} rx={7} fill="#333" stroke={O} strokeWidth={3} /><rect x={-10} y={-27} width={20} height={36} fill="#9fd4ff" /></g>
);
export const Cup: FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <path d="M-22 -20 H22 L16 22 H-16Z" fill="#fff" stroke={O} strokeWidth={3} />
      <path d="M22 -10 q18 2 0 20" fill="none" stroke={O} strokeWidth={3} />
      <path d={`M-6 -30 q-8 -14 0 -26 M8 -30 q8 -14 0 -${26 + (f % 10)}`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.7} />
    </g>
  );
};
export const Bag: FC = () => (
  <g><rect x={-46} y={6} width={92} height={110} rx={14} fill="#8a5a33" stroke={O} strokeWidth={4} /><path d="M-30 6 Q0 -40 30 6" fill="none" stroke={O} strokeWidth={6} /><rect x={-30} y={30} width={60} height={30} rx={6} fill="#6e4524" stroke={O} strokeWidth={3} /></g>
);
