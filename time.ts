import {createContext, useContext} from 'react';
import {useCurrentFrame, spring} from 'remotion';
import {words} from '../data/words';
import {scenes} from '../data/scenes';

export const FPS = 30, W = 1080, H = 1920;
export const norm = (s: string) =>
  s.normalize('NFC').replace(/[।,?!"'“”‘’—\-:;()\[\]….]/g, '').replace(/\s+/g, ' ').trim();

export const sc = (id: number) => scenes.find((x) => x.id === id)!;
const cache: Record<number, typeof words> = {};
const sw = (id: number) =>
  cache[id] ?? (cache[id] = words.filter((w) => w.s >= sc(id).s - 0.01 && w.s < sc(id).e));

function match(ws: typeof words, p: string[], n: number) {
  let c = 0;
  for (let i = 0; i + p.length <= ws.length; i++) {
    let ok = true;
    for (let j = 0; j < p.length; j++) if (ws[i + j].n !== p[j]) { ok = false; break; }
    if (ok) { if (c === n) return {s: ws[i].s, e: ws[i + p.length - 1].e}; c++; }
  }
  return null;
}
export function find(id: number, phrase: string, n = 0) {
  const ws = sw(id);
  const p = norm(phrase).split(' ');
  for (let k = p.length; k >= 1; k--) {
    const r = match(ws, p.slice(0, k), n) || match(ws, p.slice(0, k), 0);
    if (r) return r;
  }
  return {s: sc(id).s, e: sc(id).s + 1};
}
/** start (sec) of a phrase inside scene id; n = occurrence index */
export const T = (id: number, phrase: string, n = 0) => find(id, phrase, n).s;
/** end (sec) of a phrase inside scene id */
export const E = (id: number, phrase: string, n = 0) => find(id, phrase, n).e;

export const SceneCtx = createContext({id: 1, from: 0, s: 0, e: 1});
export const useScene = () => useContext(SceneCtx);
/** global time in seconds */
export const useG = () => {
  const f = useCurrentFrame();
  const {from} = useScene();
  return (from + f) / FPS;
};
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const ramp = (g: number, a: number, b: number) => clamp((g - a) / Math.max(1e-6, b - a));
export function at<V>(g: number, pairs: [number, V][], def: V): V {
  let r = def;
  for (const [t, v] of pairs) if (g >= t) r = v;
  return r;
}
export const pop = (g: number, t0: number, damping = 11) =>
  spring({frame: Math.max(0, (g - t0) * FPS), fps: FPS, config: {damping, stiffness: 170, mass: 0.55}});
export const bn = (n: number | string) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[+d]);
