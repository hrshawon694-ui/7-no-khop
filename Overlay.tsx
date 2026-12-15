import React, {FC, ReactNode} from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {loadFont} from '@remotion/google-fonts/HindSiliguri';
import {captions} from '../data/captions';
import {FPS, W, H, T, E, useG, useScene, ramp, pop, clamp} from '../lib/time';

export const {fontFamily: FONT} = loadFont('normal', {weights: ['400', '600', '700'], subsets: ['bengali', 'latin']});
const O = '#222222';

/* ---------- Sound effect at global time t (sec) ---------- */
export const Sfx: FC<{n: string; t: number; v?: number}> = ({n, t, v = 0.25}) => {
  const {from} = useScene();
  const f = Math.round(t * FPS) - from;
  if (f < -2) return null;
  return (
    <Sequence from={Math.max(0, f)} durationInFrames={FPS * 8}>
      <Audio src={staticFile(`sfx/${n}.wav`)} volume={v} />
    </Sequence>
  );
};

/* ---------- Stage: full-screen SVG ---------- */
export const Stage: FC<{children: ReactNode}> = ({children}) => (
  <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
);

/* ---------- Pop-up element centered at x,y ---------- */
export const Pop: FC<{x: number; y: number; a: number; b: number; s?: number; rot?: number; sfx?: string; children: ReactNode}> = ({x, y, a, b, s = 1, rot = 0, sfx = 'pop', children}) => {
  const g = useG();
  if (g < a || g > b + 0.3) return null;
  const p = pop(g, a);
  const out = 1 - ramp(g, b, b + 0.25);
  return (
    <>
      {sfx ? <Sfx n={sfx} t={a} v={0.2} /> : null}
      <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${p * s}) rotate(${rot}deg)`, opacity: clamp(p * 1.6) * out}}>{children}</div>
    </>
  );
};

/* ---------- Full-screen layer with fade ---------- */
export const Layer: FC<{a: number; b: number; fade?: number; children: ReactNode}> = ({a, b, fade = 0.3, children}) => {
  const g = useG();
  if (g < a || g > b) return null;
  const o = ramp(g, a, a + fade) * (1 - ramp(g, b - fade, b));
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};

/* ---------- Badges, stamps, cards ---------- */
export const NameBadge: FC<{x: number; y: number; a: number; b: number; text: string; color?: string}> = ({x, y, a, b, text, color = '#ff7a59'}) => (
  <Pop x={x} y={y} a={a} b={b}>
    <div style={{background: color, color: '#fff', border: `4px solid ${O}`, borderRadius: 60, padding: '8px 34px', fontFamily: FONT, fontWeight: 700, fontSize: 44, whiteSpace: 'nowrap', boxShadow: '0 6px 0 rgba(0,0,0,.35)'}}>{text}</div>
  </Pop>
);

export const LocPill: FC<{a: number; b: number; text: string}> = ({a, b, text}) => {
  const g = useG();
  if (g < a || g > b + 0.4) return null;
  const p = pop(g, a, 14);
  const out = 1 - ramp(g, b, b + 0.35);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 120 - (1 - p) * 120, display: 'flex', justifyContent: 'center', opacity: out}}>
      <div style={{background: 'rgba(15,15,20,.82)', color: '#fff', borderRadius: 60, padding: '14px 40px', fontFamily: FONT, fontWeight: 600, fontSize: 40, border: '3px solid #ffffff55'}}>● {text}</div>
    </div>
  );
};

export const Stamp: FC<{x: number; y: number; a: number; b: number; text: string; color?: string; rot?: number; size?: number}> = ({x, y, a, b, text, color = '#e23b3b', rot = -6, size = 78}) => {
  const g = useG();
  if (g < a || g > b + 0.3) return null;
  const k = 1 + (1 - ramp(g, a, a + 0.14)) * 1.6;
  const out = 1 - ramp(g, b, b + 0.25);
  return (
    <>
      <Sfx n="stamp" t={a} v={0.35} />
      <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${k})`, opacity: ramp(g, a, a + 0.08) * out}}>
        <div style={{border: `9px solid ${color}`, color, borderRadius: 22, padding: '6px 36px', fontFamily: FONT, fontWeight: 700, fontSize: size, background: 'rgba(255,255,255,.88)', whiteSpace: 'nowrap', textAlign: 'center', lineHeight: 1.25}}>{text}</div>
      </div>
    </>
  );
};

export const NoteCard: FC<{x: number; y: number; a: number; b: number; title: string; lines?: string[]; color?: string; icon?: ReactNode; rot?: number; w?: number}> = ({x, y, a, b, title, lines = [], color = '#ffe27a', icon, rot = -3, w = 700}) => (
  <Pop x={x} y={y} a={a} b={b} rot={rot}>
    <div style={{width: w, background: color, border: `5px solid ${O}`, borderRadius: 24, padding: '34px 36px 28px', fontFamily: FONT, color: O, boxShadow: '0 12px 0 rgba(0,0,0,.3)', position: 'relative', textAlign: 'center'}}>
      <div style={{position: 'absolute', left: '50%', top: -20, width: 36, height: 36, borderRadius: 18, background: '#d9302f', border: `4px solid ${O}`, transform: 'translateX(-50%)'}} />
      {icon ? <div style={{display: 'flex', justifyContent: 'center', marginBottom: 6}}>{icon}</div> : null}
      <div style={{fontWeight: 700, fontSize: 60, lineHeight: 1.2}}>{title}</div>
      {lines.map((l, i) => <div key={i} style={{fontWeight: 600, fontSize: 44, marginTop: 8, lineHeight: 1.25}}>{l}</div>)}
    </div>
  </Pop>
);

/* ---------- Bubbles & dialogue ---------- */
export type BK = 'say' | 'ghost' | 'whisper' | 'think' | 'scream';
export type LineDef = {who: string; text: string; a: string; an?: number; b?: string; bn?: number; kind?: BK; hold?: number};
export type Line = {who: string; text: string; t0: number; t1: number; kind: BK};
export const mk = (id: number, defs: LineDef[]): Line[] =>
  defs.map((d) => ({
    who: d.who, text: d.text, kind: d.kind ?? 'say',
    t0: T(id, d.a, d.an ?? 0),
    t1: E(id, d.b ?? d.a, d.bn ?? (d.b ? 0 : d.an ?? 0)) + (d.hold ?? 0.4),
  }));
export const speaking = (lines: Line[], g: number, who: string) => lines.some((l) => l.who === who && l.kind !== 'think' && g >= l.t0 && g < l.t1 - 0.3);
export const quietOf = (lines: Line[]): [number, number][] => lines.map((l) => [l.t0, l.t1]);

const STY: Record<BK, {fill: string; stroke: string; color: string; dash?: string}> = {
  say: {fill: '#ffffff', stroke: O, color: O},
  ghost: {fill: '#0b0b10', stroke: '#c0303a', color: '#f4f4f4'},
  whisper: {fill: '#e8edef', stroke: O, color: '#333', dash: '12 9'},
  think: {fill: '#ffffff', stroke: O, color: O},
  scream: {fill: '#fff1a8', stroke: O, color: '#b3262e'},
};

const Bubble: FC<{tx: number; ty: number; text: string; kind: BK; a: number; b: number}> = ({tx, ty, text, kind, a, b}) => {
  const g = useG();
  const p = pop(g, a, 13);
  const out = 1 - ramp(g, b - 0.15, b);
  const st = STY[kind];
  const fs = kind === 'scream' ? 64 : 48;
  const len = [...text].length;
  const w = Math.min(900, Math.max(330, len * 26 + 110));
  const cpl = Math.max(8, Math.floor((w - 90) / (fs * 0.5)));
  const lines = Math.max(1, Math.ceil(len / cpl));
  const h = lines * fs * 1.3 + 60;
  const left = clamp(tx - w / 2, 36, W - 36 - w);
  const top = Math.max(110, ty - 70 - h);
  const bx = clamp(tx, left + 70, left + w - 70);
  const jit = kind === 'scream' ? Math.sin(g * 90) * 4 : 0;
  const flick = kind === 'ghost' ? 0.88 + 0.12 * Math.sin(g * 40) : 1;
  return (
    <>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: clamp(p * 1.6) * out * flick, transform: `translate(${jit}px,0) scale(${0.6 + 0.4 * Math.min(p, 1.1)})`, transformOrigin: `${tx}px ${ty}px`, filter: kind === 'ghost' ? 'drop-shadow(0 0 14px #c0303a)' : undefined}}>
        {kind === 'think' ? (
          <>
            <circle cx={bx} cy={top + h + 24} r={17} fill={st.fill} stroke={st.stroke} strokeWidth={5} />
            <circle cx={bx + (tx - bx) * 0.5} cy={top + h + 24 + (ty - top - h - 24) * 0.5} r={11} fill={st.fill} stroke={st.stroke} strokeWidth={5} />
          </>
        ) : (
          <>
            <polygon points={`${bx - 30},${top + h - 3} ${bx + 30},${top + h - 3} ${tx},${ty}`} fill={st.fill} stroke={st.stroke} strokeWidth={5} strokeLinejoin="round" />
            <rect x={left} y={top} width={w} height={h} rx={38} fill={st.fill} stroke={st.stroke} strokeWidth={5} strokeDasharray={st.dash} />
            <rect x={bx - 26} y={top + h - 8} width={52} height={12} fill={st.fill} />
          </>
        )}
        {kind === 'think' ? <rect x={left} y={top} width={w} height={h} rx={60} fill={st.fill} stroke={st.stroke} strokeWidth={5} strokeDasharray="2 0" /> : null}
      </svg>
      <div style={{position: 'absolute', left, top, width: w, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 34px', boxSizing: 'border-box', fontFamily: FONT, fontWeight: kind === 'whisper' ? 600 : 700, fontStyle: kind === 'whisper' ? 'italic' : 'normal', fontSize: fs, lineHeight: 1.3, color: st.color, opacity: clamp(p * 1.6) * out, transform: `translate(${jit}px,0)`}}>{text}</div>
    </>
  );
};

export const Dialogue: FC<{lines: Line[]; pos: Record<string, {x: number; y: number}>}> = ({lines, pos}) => {
  const g = useG();
  return (
    <>
      {lines.map((l, i) => (
        <React.Fragment key={i}>
          <Sfx n={l.kind === 'ghost' ? 'whoosh' : 'pop'} t={l.t0} v={l.kind === 'ghost' ? 0.14 : 0.2} />
          {g >= l.t0 && g < l.t1 && pos[l.who] ? <Bubble tx={pos[l.who].x} ty={pos[l.who].y} text={l.text} kind={l.kind} a={l.t0} b={l.t1} /> : null}
        </React.Fragment>
      ))}
    </>
  );
};

/* ---------- Captions (only when no callout/card is showing) ---------- */
const KEYS = ['লাশ', 'চোখ', 'খোপ', 'নিয়ম', 'সাত নম্বর', 'তিনটা সতেরো', 'বত্রিশ', 'মর্গ', 'সেকেন্ড', 'চিহ্নিত', 'চশমা', 'কালো', 'মৃত', 'ঠান্ডা', 'ফাঁকা', 'সাড়া', 'দয়া'];
const KRE = new RegExp(`(${KEYS.join('|')})`, 'g');
export const Captions: FC<{quiet?: [number, number][]}> = ({quiet = []}) => {
  const g = useG();
  const cap = captions.find((c) => g >= c.s && g < c.e);
  if (!cap || quiet.some(([a, b]) => g >= a && g <= b)) return null;
  const p = ramp(g, cap.s, cap.s + 0.18);
  const parts = cap.t.split(KRE);
  return (
    <div style={{position: 'absolute', left: 30, right: 30, top: 1640, display: 'flex', justifyContent: 'center', opacity: p, transform: `translateY(${(1 - p) * 26}px)`}}>
      <div style={{background: 'rgba(10,10,14,.62)', borderRadius: 30, padding: '10px 34px', fontFamily: FONT, fontWeight: 700, fontSize: 56, lineHeight: 1.3, color: '#fff', textAlign: 'center', maxWidth: 1020}}>
        {parts.map((s, i) => (i % 2 === 1 ? <span key={i} style={{color: '#ffd84a'}}>{s}</span> : <React.Fragment key={i}>{s}</React.Fragment>))}
      </div>
    </div>
  );
};

/* ---------- Camera, shake, tint, flash, vignette ---------- */
export const Cam: FC<{z0?: number; z1?: number; fx?: number; fy?: number; shake?: [number, number, number][]; children: ReactNode}> = ({z0 = 1.03, z1 = 1.09, fx = 540, fy = 1000, shake = [], children}) => {
  const g = useG();
  const {s, e} = useScene();
  const z = z0 + (z1 - z0) * ramp(g, s, e);
  let dx = 0, dy = 0;
  for (const [a, b, amp] of shake) {
    if (g >= a && g <= b) {
      const k = Math.min(1, (b - g) * 3 + 0.3);
      dx += Math.sin(g * 71) * amp * k;
      dy += Math.cos(g * 83) * amp * k;
    }
  }
  return <AbsoluteFill style={{transform: `translate(${dx}px,${dy}px) scale(${Math.max(1.03, z)})`, transformOrigin: `${fx}px ${fy}px`}}>{children}</AbsoluteFill>;
};

export const Tint: FC<{a: number; b: number; color: string; alpha?: number; fade?: number}> = ({a, b, color, alpha = 0.3, fade = 0.8}) => {
  const g = useG();
  if (g < a || g > b) return null;
  return <AbsoluteFill style={{background: color, opacity: alpha * ramp(g, a, a + fade) * (1 - ramp(g, b - fade, b)), pointerEvents: 'none'}} />;
};
export const Flash: FC<{a: number; color?: string; dur?: number}> = ({a, color = '#fff', dur = 0.35}) => {
  const g = useG();
  if (g < a || g > a + dur) return null;
  return <AbsoluteFill style={{background: color, opacity: 0.85 * (1 - ramp(g, a, a + dur)), pointerEvents: 'none'}} />;
};
export const Vig: FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,.45) 100%)', pointerEvents: 'none'}} />
);
/** scene wrapper: black fade-in at the start, optional fade-out at the end */
export const SceneFade: FC<{out?: boolean}> = ({out}) => {
  const g = useG();
  const {s, e} = useScene();
  const o = Math.max(1 - ramp(g, s, s + 0.3), out ? ramp(g, e - 0.6, e) : 0);
  return <AbsoluteFill style={{background: '#000', opacity: o, pointerEvents: 'none'}} />;
};
export {T, E};
