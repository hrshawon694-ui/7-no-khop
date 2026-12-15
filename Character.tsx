import React, {FC, ReactNode, useId} from 'react';
import {useCurrentFrame} from 'remotion';

const O = '#222222';
export type Kind = 'asad' | 'asadOld' | 'latif' | 'rubel' | 'rokeya' | 'corpse' | 'faysal' | 'extra';
export type Expr = 'neutral' | 'smile' | 'sad' | 'scared' | 'angry' | 'surprised' | 'think' | 'tired' | 'blank';
type Look = {skin: string; hair: string; shirt: string; pants: string; shoe: string};
const LOOK: Record<Kind, Look> = {
  asad: {skin: '#b98456', hair: '#1b1b1b', shirt: '#8fc4e8', pants: '#7d8085', shoe: '#3b3b3b'},
  asadOld: {skin: '#b98456', hair: '#cfcfcf', shirt: '#a9bccb', pants: '#6e7176', shoe: '#3b3b3b'},
  latif: {skin: '#a8794f', hair: '#d8d8d2', shirt: '#8b8d90', pants: '#2f5a3a', shoe: '#4a3c2e'},
  rubel: {skin: '#c8956a', hair: '#1b1b1b', shirt: '#c2ad6b', pants: '#b49f5e', shoe: '#161616'},
  rokeya: {skin: '#a8794f', hair: '#1b1b1b', shirt: '#1f6b43', pants: '#1f6b43', shoe: '#6b4a2b'},
  corpse: {skin: '#cfd3c6', hair: '#1b1b1b', shirt: '#e5c038', pants: '#3a3d4a', shoe: '#cfd3c6'},
  faysal: {skin: '#b98456', hair: '#1b1b1b', shirt: '#f1f1ec', pants: '#2a2a2a', shoe: '#6b5a46'},
  extra: {skin: '#c08a5d', hair: '#222222', shirt: '#c46a4a', pants: '#3f4a6b', shoe: '#333333'},
};
const XV = [
  {skin: '#c08a5d', shirt: '#c46a4a', pants: '#3f4a6b'},
  {skin: '#a8794f', shirt: '#5a8f5a', pants: '#554433'},
  {skin: '#d1a074', shirt: '#6a7fc4', pants: '#333a44'},
  {skin: '#b98456', shirt: '#c4478a', pants: '#2f5a3a'},
  {skin: '#d1a074', shirt: '#f0c24a', pants: '#8a4a4a'},
];
const BR: Record<Expr, [number, number, number]> = {
  neutral: [0, 0, 0], smile: [-2, -2, -3], sad: [-9, 5, 0], scared: [-10, -3, -8], angry: [9, -5, 2],
  surprised: [-4, -4, -12], think: [-6, 0, -2], tired: [3, 7, 3], blank: [0, 0, 0],
};
const CLOSED: Record<Expr, string> = {
  neutral: 'M-16 -327 L16 -327', blank: 'M-16 -327 L16 -327', think: 'M-14 -325 L14 -331',
  smile: 'M-24 -334 Q0 -308 24 -334', sad: 'M-20 -320 Q0 -340 20 -320', angry: 'M-20 -322 Q0 -336 20 -322',
  scared: 'M-18 -324 Q-9 -334 0 -324 Q9 -314 18 -324', surprised: '', tired: 'M-14 -326 Q0 -322 14 -326',
};

export type CharProps = {
  kind: Kind; x: number; y: number; s?: number; flip?: boolean; expr?: Expr; talk?: boolean; look?: number;
  arms?: [number, number]; rot?: number; tremble?: number; bob?: number; walk?: number; black?: boolean;
  glassesOff?: boolean; eyesClosed?: boolean; hold?: ReactNode; holdL?: ReactNode; variant?: number;
  hunch?: number; tear?: boolean; sweat?: boolean; seed?: number; sit?: boolean; cloth?: boolean; shadow?: boolean;
};

export const Character: FC<CharProps> = (p) => {
  const f = useCurrentFrame();
  const id = useId().replace(/:/g, '');
  const {kind, x, y, s = 1.8, flip, expr = 'neutral', talk, look = 0, arms = [8, 8], rot = 0, tremble = 0, bob = 1, walk = 0, black, glassesOff, eyesClosed, hold, holdL, variant = 0, tear, sweat, seed = 0, sit, cloth, shadow = true} = p;
  const L: Look = {...LOOK[kind], ...(kind === 'extra' ? XV[variant % XV.length] : {})};
  const bobY = bob ? Math.sin((f + seed * 13) / 16) * 5 * bob : 0;
  const tx = tremble ? Math.sin(f * 2.7 + seed) * tremble : 0;
  const ty = tremble ? Math.cos(f * 3.3) * tremble * 0.5 : 0;
  const sw = walk ? Math.sin(f * 0.35 * walk) * 24 : 0;
  const blink = !black && !eyesClosed && (f + seed * 37) % 110 < 4;
  const eyesBlack = !!black || kind === 'corpse';
  const open = eyesClosed ? 0 : blink ? 0.1 : 1;
  const [bi, bo, bl] = BR[expr];
  const ery = (expr === 'surprised' || expr === 'scared' ? 21 : expr === 'tired' ? 11 : 17) * Math.max(open, 0.06);
  const tw = kind === 'faysal' ? 78 : kind === 'rokeya' ? 68 : 62;
  const hunch = p.hunch ?? (kind === 'latif' ? 5 : 0);
  const mouthIdx = talk ? [0, 1, 2, 1, 0, 2, 1][Math.floor(f / 3) % 7] : 0;
  const lungi = kind === 'latif', sari = kind === 'rokeya';
  const hasGlasses = (kind === 'latif' && !glassesOff) || kind === 'asadOld';
  const legA = sit ? [-90, -90] : [sw, -sw];

  const Leg = (sx: number, a: number) => (
    <g transform={`rotate(${a} ${sx} -140)`}>
      <line x1={sx} y1={-140} x2={sx} y2={-18} stroke={O} strokeWidth={43} strokeLinecap="round" />
      <line x1={sx} y1={-140} x2={sx} y2={-18} stroke={L.pants} strokeWidth={36} strokeLinecap="round" />
      <ellipse cx={sx + 4} cy={-10} rx={28} ry={13} fill={L.shoe} stroke={O} strokeWidth={3} />
    </g>
  );
  const Arm = (side: -1 | 1, ang: number, child?: ReactNode) => (
    <g transform={`translate(${side * (tw + 6)} -278) rotate(${side < 0 ? ang : -ang})`}>
      <line x1={0} y1={0} x2={0} y2={104} stroke={O} strokeWidth={37} strokeLinecap="round" />
      <line x1={0} y1={0} x2={0} y2={104} stroke={L.shirt} strokeWidth={30} strokeLinecap="round" />
      {kind === 'corpse' && side === 1 ? <rect x={-17} y={90} width={34} height={8} fill="#d2222a" stroke={O} strokeWidth={2} /> : null}
      <circle cx={0} cy={118} r={19} fill={L.skin} stroke={O} strokeWidth={3} />
      {child ? <g transform="translate(0,118)">{child}</g> : null}
    </g>
  );
  const Eye = (cx: number) => {
    const cy = -372;
    if (open < 0.15 && !eyesBlack) return <path d={`M${cx - 13} ${cy} Q${cx} ${cy + 10} ${cx + 13} ${cy}`} stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />;
    if (eyesBlack) return (
      <g>
        <ellipse cx={cx} cy={cy} rx={17} ry={ery + 3} fill="#050505" stroke={O} strokeWidth={3} />
        <circle cx={cx - 5} cy={cy - 7} r={4.5} fill="#fff" opacity={0.9} />
        <circle cx={cx + 6} cy={cy + 6} r={2.2} fill="#cfe9ff" opacity={0.8} />
      </g>
    );
    if (glassesOff && kind === 'latif') return (
      <g>
        <ellipse cx={cx} cy={cy} rx={15} ry={ery} fill="#7b2d2d" stroke={O} strokeWidth={3} />
        <path d={`M${cx - 8} ${cy + 2} l5 7 M${cx + 3} ${cy - 1} l7 6 M${cx - 2} ${cy + 8} l2 5`} stroke="#3d0f0f" strokeWidth={1.8} />
        <path d={`M${cx - 15} ${cy} A15 ${ery} 0 0 1 ${cx + 15} ${cy} Z`} fill={L.skin} stroke={O} strokeWidth={3} />
      </g>
    );
    return (
      <g>
        <ellipse cx={cx} cy={cy} rx={15} ry={ery} fill="#fff" stroke={O} strokeWidth={3} />
        <circle cx={cx + look * 5} cy={cy} r={Math.min(7.5, ery - 1)} fill="#4a2c14" />
        <circle cx={cx + look * 5 - 2} cy={cy - 2} r={2} fill="#fff" />
      </g>
    );
  };
  const Mouth = () => {
    if (talk && mouthIdx === 1) return <ellipse cx={0} cy={-326} rx={12} ry={7} fill="#5b1717" stroke={O} strokeWidth={3} />;
    if (talk && mouthIdx === 2) return <ellipse cx={0} cy={-324} rx={15} ry={14} fill="#5b1717" stroke={O} strokeWidth={3} />;
    if (expr === 'surprised') return <ellipse cx={0} cy={-322} rx={11} ry={15} fill="#5b1717" stroke={O} strokeWidth={3} />;
    return <path d={CLOSED[expr]} stroke={O} strokeWidth={4} fill="none" strokeLinecap="round" />;
  };
  const hairH = kind === 'latif' ? -452 : -470;
  const showHair = kind !== 'rubel';
  const lyingPivot = `0 -220`;

  return (
    <g transform={`translate(${x + tx} ${y + bobY * s + ty}) scale(${flip ? -s : s} ${s}) rotate(${rot} ${lyingPivot})`}>
      <defs>
        <clipPath id={`${id}t`}><rect x={-tw} y={-300} width={2 * tw} height={180} rx={44} /></clipPath>
      </defs>
      {shadow && rot === 0 ? <ellipse cx={0} cy={4} rx={96} ry={14} fill="rgba(0,0,0,.25)" /> : null}
      {/* legs / lower garment */}
      {lungi ? (
        <g>
          <path d="M-62 -150 L62 -150 L70 -24 Q0 -10 -70 -24Z" fill="#2f5a3a" stroke={O} strokeWidth={4} />
          <g clipPath="none" stroke="#173a24" strokeWidth={3} opacity={0.7}>
            <path d="M-40 -150 L-44 -20 M-10 -150 L-12 -16 M20 -150 L22 -16 M46 -150 L50 -20 M-66 -110 H66 M-68 -70 H68" />
          </g>
          <ellipse cx={-28} cy={-10} rx={24} ry={11} fill={L.skin} stroke={O} strokeWidth={3} />
          <ellipse cx={28} cy={-10} rx={24} ry={11} fill={L.skin} stroke={O} strokeWidth={3} />
        </g>
      ) : sari ? (
        <g>
          <path d="M-66 -150 L66 -150 L80 -20 Q0 -4 -80 -20Z" fill="#1f6b43" stroke={O} strokeWidth={4} />
          <path d="M-74 -52 Q0 -36 74 -52 L78 -34 Q0 -18 -78 -34Z" fill="#124a2d" />
          <ellipse cx={-28} cy={-8} rx={24} ry={10} fill={L.shoe} stroke={O} strokeWidth={3} />
          <ellipse cx={28} cy={-8} rx={24} ry={10} fill={L.shoe} stroke={O} strokeWidth={3} />
        </g>
      ) : (
        <g>{Leg(-26, legA[0])}{Leg(26, legA[1])}</g>
      )}
      <g transform={`rotate(${hunch} 0 -130)`}>
        {/* headscarf behind head */}
        {sari ? <path d="M0 -450 C-98 -450 -102 -340 -86 -294 L-30 -284 L30 -284 L86 -294 C102 -340 98 -450 0 -450Z" fill="#1f6b43" stroke={O} strokeWidth={4} /> : null}
        {/* torso */}
        <rect x={-tw} y={-300} width={2 * tw} height={180} rx={44} fill={L.shirt} stroke={O} strokeWidth={4} />
        <g clipPath={`url(#${id}t)`}>
          {kind === 'corpse' ? <path d={Array.from({length: 7}, (_, i) => `M${-tw + i * 22} -300 V-120`).join(' ') + Array.from({length: 8}, (_, i) => ` M${-tw} ${-296 + i * 24} H${tw}`).join(' ')} stroke="#b88a00" strokeWidth={4} opacity={0.65} /> : null}
          {sari ? <path d="M-68 -296 L68 -190 L68 -150 L-68 -250Z" fill="#2f8a5c" opacity={0.7} /> : null}
          {kind === 'faysal' ? <path d="M-30 -280 Q-10 -200 -40 -130 M30 -280 Q20 -200 50 -130" stroke="#cfcfc8" strokeWidth={4} fill="none" /> : null}
          {kind === 'rubel' ? <path d="M-62 -292 H62" stroke="#9c8a4a" strokeWidth={8} /> : null}
        </g>
        {!sari && kind !== 'rubel' ? <polygon points="-16,-300 0,-276 16,-300" fill={L.skin} stroke={O} strokeWidth={3} /> : null}
        {kind === 'rubel' ? (
          <g>
            <rect x={-60} y={-296} width={30} height={12} fill="#7a6a35" stroke={O} strokeWidth={2} />
            <rect x={30} y={-296} width={30} height={12} fill="#7a6a35" stroke={O} strokeWidth={2} />
            <circle cx={-34} cy={-250} r={10} fill="#e8c64a" stroke={O} strokeWidth={2.5} />
            <rect x={14} y={-258} width={30} height={14} rx={2} fill="#fff" stroke={O} strokeWidth={2} />
            <polygon points="-16,-300 0,-276 16,-300" fill={L.skin} stroke={O} strokeWidth={3} />
          </g>
        ) : null}
        {kind === 'asad' || kind === 'asadOld' ? <rect x={20} y={-262} width={26} height={24} rx={3} fill="none" stroke="#5a7d96" strokeWidth={3} /> : null}
        {/* arms */}
        {Arm(-1, arms[0], holdL)}
        {Arm(1, arms[1], hold)}
        {/* neck + head */}
        <rect x={-15} y={-310} width={30} height={22} fill={L.skin} stroke={O} strokeWidth={3} />
        <circle cx={-68} cy={-365} r={12} fill={L.skin} stroke={O} strokeWidth={3} />
        <circle cx={68} cy={-365} r={12} fill={L.skin} stroke={O} strokeWidth={3} />
        <ellipse cx={0} cy={-365} rx={66} ry={72} fill={L.skin} stroke={O} strokeWidth={4} />
        {kind === 'asadOld' ? (
          <g fill="#7a7a7a">
            {Array.from({length: 18}, (_, i) => <circle key={i} cx={-44 + (i % 9) * 11} cy={-316 + Math.floor(i / 9) * 12 + (i % 3) * 3} r={1.8} />)}
          </g>
        ) : null}
        {kind === 'latif' || kind === 'asadOld' ? <path d="M-30 -418 Q0 -426 30 -418 M-24 -408 Q0 -414 24 -408 M-26 -338 Q-34 -330 -30 -322 M26 -338 Q34 -330 30 -322" stroke="#6b4a2d" strokeWidth={2.5} fill="none" /> : null}
        {/* hair */}
        {showHair && !sari ? <path d={`M-67 -368 C-72 ${hairH} 72 ${hairH} 67 -368 C58 -395 30 -412 0 -410 C-30 -412 -58 -395 -67 -368Z`} fill={L.hair} stroke={O} strokeWidth={4} /> : null}
        {kind === 'faysal' || kind === 'corpse' ? <path d="M-34 -430 L-24 -466 L-12 -432 M-6 -434 L6 -472 L16 -434 M18 -430 L34 -462 L38 -426" fill={L.hair} stroke={O} strokeWidth={3} /> : null}
        {sari ? <path d="M-64 -392 Q0 -446 64 -392 Q42 -418 0 -420 Q-42 -418 -64 -392Z" fill="#1f6b43" stroke={O} strokeWidth={4} /> : null}
        {kind === 'rubel' ? (
          <g>
            <path d="M-70 -392 C-70 -466 70 -466 70 -392Z" fill="#c2ad6b" stroke={O} strokeWidth={4} />
            <path d="M-74 -392 Q0 -370 74 -392 L68 -404 Q0 -390 -68 -404Z" fill="#8a7a3a" stroke={O} strokeWidth={3} />
            <circle cx={0} cy={-428} r={9} fill="#e8c64a" stroke={O} strokeWidth={2.5} />
          </g>
        ) : null}
        {/* brows */}
        <g stroke={O} strokeWidth={6} strokeLinecap="round">
          <line x1={-46} y1={-404 + bo + bl} x2={-12} y2={-404 + bi + bl} />
          <line x1={46} y1={-404 + bo + bl} x2={12} y2={-404 + bi + bl} />
        </g>
        {/* eyes */}
        {hasGlasses ? (
          <g>
            <rect x={-54} y={-394} width={46} height={38} rx={13} fill="#0b0b0b" stroke={O} strokeWidth={6} />
            <rect x={8} y={-394} width={46} height={38} rx={13} fill="#0b0b0b" stroke={O} strokeWidth={6} />
            <line x1={-8} y1={-378} x2={8} y2={-378} stroke={O} strokeWidth={6} />
            <line x1={-54} y1={-382} x2={-66} y2={-376} stroke={O} strokeWidth={5} />
            <line x1={54} y1={-382} x2={66} y2={-376} stroke={O} strokeWidth={5} />
            <path d="M-44 -386 L-32 -386 M18 -386 L30 -386" stroke="#fff" strokeWidth={3} opacity={0.3} />
          </g>
        ) : (
          <g>{Eye(-27)}{Eye(27)}</g>
        )}
        {cloth ? <rect x={-62} y={-396} width={124} height={44} rx={10} fill="#d7dde0" stroke={O} strokeWidth={4} opacity={0.96} /> : null}
        {/* nose + mouth */}
        <path d="M-4 -352 Q0 -344 6 -352" stroke="#7a4f2b" strokeWidth={3} fill="none" />
        <Mouth />
        {kind === 'rubel' ? <path d="M-32 -338 Q-16 -354 0 -342 Q16 -354 32 -338 Q16 -330 0 -336 Q-16 -330 -32 -338Z" fill="#1b1b1b" stroke={O} strokeWidth={2} /> : null}
        {tear ? <ellipse cx={-30} cy={-340 + ((f % 24) / 24) * 34} rx={5} ry={8} fill="#7fc8ff" stroke={O} strokeWidth={1.5} /> : null}
        {tear ? <ellipse cx={30} cy={-340 + (((f + 8) % 24) / 24) * 34} rx={5} ry={8} fill="#7fc8ff" stroke={O} strokeWidth={1.5} /> : null}
        {sweat ? <path d={`M62 ${-420 + (f % 30) * 0.6} q-9 14 0 20 q9 -6 0 -20z`} fill="#8fd3ff" stroke={O} strokeWidth={2} /> : null}
      </g>
    </g>
  );
};
