import React, {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {useG, ramp, pop, bn, clamp} from '../lib/time';
import {Layer, Sfx, FONT, Stamp} from './Overlay';
import {Icon, IconName} from './Icons';
const O = '#222222';
const base: React.CSSProperties = {fontFamily: FONT, fontWeight: 700};

/* ---------- Chalkboard with the five rules ---------- */
const RULES: [string, IconName][] = [
  ['রাত ৩:১৭-র পর কোনো খোপ খুলবে না', 'clock'],
  ['খোলা চোখের লাশের দিকে ৭ সেকেন্ডের বেশি তাকাবে না', 'eye'],
  ['লাশকে নাম ধরে ডাকবে না', 'cross'],
  ['কেউ নিজের নাম ধরে ডাকলে সাড়া দেবে না', 'warn'],
  ['সাত নম্বর খোপ সবসময় ফাঁকা থাকবে', 'drawer'],
];
export const RulesBoard: FC<{a: number; b: number; times: number[]; all?: boolean; erase?: number; rewrite?: number}> = ({a, b, times, all, erase, rewrite}) => {
  const g = useG();
  return (
    <Layer a={a} b={b} fade={0.4}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #2a4b42 0%, #17302a 100%)'}}>
        {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{position: 'absolute', left: 80 + ((i * 331) % 900), top: 120 + ((i * 457) % 1600), width: 260, height: 90, borderRadius: 60, background: '#fff', opacity: 0.025, filter: 'blur(18px)'}} />)}
        <div style={{...base, position: 'absolute', top: 110, width: '100%', textAlign: 'center', fontSize: 84, color: '#ffe48a'}}>মর্গের পাঁচ নিয়ম</div>
        <div style={{position: 'absolute', top: 230, left: 160, right: 160, height: 6, background: '#ffe48a', opacity: 0.6, borderRadius: 3}} />
        {RULES.map(([txt, ic], i) => {
          const t = all ? a : times[i];
          const nxt = all ? 9999 : times[i + 1] ?? 9999;
          let w = ramp(g, t, t + 0.9);
          if (i === 4 && erase !== undefined && rewrite !== undefined) w = g < erase ? 1 : g < rewrite ? 1 - ramp(g, erase, erase + 0.8) : ramp(g, rewrite, rewrite + 1.2);
          const active = all ? i === 4 : g >= t && g < nxt;
          const last = i === 4;
          return (
            <div key={i} style={{position: 'absolute', left: 60, right: 60, top: 330 + i * 270, height: 220, display: 'flex', alignItems: 'center', opacity: g >= t - 0.01 ? (active ? 1 : 0.55) : 0}}>
              {all ? (i === 4 && rewrite !== undefined ? <Sfx n="chalk" t={rewrite} v={0.3} /> : null) : <Sfx n="chalk" t={t} v={0.3} />}
              {all && i === 4 && erase !== undefined ? <Sfx n="whoosh" t={erase} v={0.2} /> : null}
              <div style={{...base, width: 110, height: 110, borderRadius: 55, border: '6px solid #f5f5ef', color: '#f5f5ef', fontSize: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{bn(i + 1)}</div>
              <div style={{...base, flex: 1, margin: '0 30px', fontSize: 54, lineHeight: 1.25, color: last ? '#ff8a8a' : '#f5f5ef', clipPath: `inset(0 ${(1 - w) * 100}% 0 0)`, transform: active ? 'scale(1.03)' : 'none', transformOrigin: 'left center'}}>{txt}</div>
              <div style={{flexShrink: 0, opacity: w}}><Icon n={ic} size={110} /></div>
            </div>
          );
        })}
      </AbsoluteFill>
    </Layer>
  );
};

/* ---------- 1..10 countdown (limit is 7) ---------- */
const CD = [1, 2, 3, 4, 7, 8, 9, 10];
export const Countdown: FC<{a: number; b: number; times: number[]}> = ({a, b, times}) => {
  const g = useG();
  const cnt = times.filter((t) => g >= t).length;
  const v = cnt ? CD[cnt - 1] : 0;
  const last = cnt ? times[cnt - 1] : a;
  const p = pop(g, last, 9);
  const danger = v >= 7;
  const col = danger ? '#ff4a4a' : '#ffffff';
  const R = 230, C = 2 * Math.PI * R;
  return (
    <Layer a={a} b={b} fade={0.3}>
      <AbsoluteFill style={{background: 'rgba(6,6,12,.78)'}}>
        {times.map((t, i) => <Sfx key={i} n="tick" t={t} v={0.3} />)}
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          <circle cx={540} cy={820} r={R} fill="none" stroke="#ffffff22" strokeWidth={28} />
          <circle cx={540} cy={820} r={R} fill="none" stroke={col} strokeWidth={28} strokeLinecap="round" strokeDasharray={`${C * (v / 10)} ${C}`} transform="rotate(-90 540 820)" />
          <circle cx={540} cy={820} r={R + 40} fill="none" stroke="#ff4a4a" strokeWidth={6} strokeDasharray="14 14" opacity={0.7} transform={`rotate(${(7 / 10) * 360 - 90} 540 820)`} />
        </svg>
        <div style={{...base, position: 'absolute', left: 0, width: '100%', top: 640, textAlign: 'center', fontSize: 300, color: col, transform: `scale(${0.7 + 0.3 * Math.min(p, 1.15)})`}}>{v ? bn(v) : ''}</div>
        <div style={{...base, position: 'absolute', width: '100%', top: 1150, textAlign: 'center', fontSize: 70, color: '#fff'}}>সেকেন্ড</div>
        <div style={{position: 'absolute', width: '100%', top: 1290, display: 'flex', justifyContent: 'center'}}>
          <div style={{...base, background: '#ff4a4a', color: '#fff', fontSize: 52, borderRadius: 50, padding: '10px 40px', border: `5px solid ${O}`}}>বিপদসীমা: ৭ সেকেন্ড</div>
        </div>
      </AbsoluteFill>
    </Layer>
  );
};

/* ---------- Analog + digital clock ---------- */
export const ClockFace: FC<{x: number; y: number; size: number; m0: number; m1: number; t0: number; t1: number}> = ({x, y, size, m0, m1, t0, t1}) => {
  const g = useG();
  const m = m0 + (m1 - m0) * ramp(g, t0, t1);
  const mi = Math.floor(m + 0.001);
  const hot = mi >= 17;
  const hrA = (3 + m / 60) * 30, mnA = m * 6;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', textAlign: 'center'}}>
      <svg width={size} height={size} viewBox="0 0 200 200">
        <circle cx={100} cy={100} r={92} fill="#f7f7f2" stroke={hot ? '#ff4a4a' : O} strokeWidth={8} />
        {Array.from({length: 12}, (_, i) => <line key={i} x1={100} y1={14} x2={100} y2={i % 3 === 0 ? 30 : 24} stroke={O} strokeWidth={i % 3 === 0 ? 6 : 3} transform={`rotate(${i * 30} 100 100)`} />)}
        <line x1={100} y1={100} x2={100} y2={52} stroke={O} strokeWidth={9} strokeLinecap="round" transform={`rotate(${hrA} 100 100)`} />
        <line x1={100} y1={100} x2={100} y2={26} stroke={hot ? '#e02a2a' : '#333'} strokeWidth={6} strokeLinecap="round" transform={`rotate(${mnA} 100 100)`} />
        <circle cx={100} cy={100} r={8} fill={O} />
      </svg>
      <div style={{...base, fontSize: size * 0.3, color: hot ? '#ff5a5a' : '#fff', marginTop: 6, textShadow: '0 0 20px rgba(255,80,80,.4)'}}>৩:{bn(String(mi).padStart(2, '0'))}</div>
    </div>
  );
};
export const ClockMG: FC<{a: number; b: number; m0: number; m1: number; t0: number; t1: number; label?: string}> = ({a, b, m0, m1, t0, t1, label}) => (
  <Layer a={a} b={b} fade={0.3}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #1a1a24 0%, #050508 100%)'}}>
      <ClockFace x={540} y={860} size={760} m0={m0} m1={m1} t0={t0} t1={t1} />
      {label ? <div style={{...base, position: 'absolute', width: '100%', top: 1380, textAlign: 'center', fontSize: 58, color: '#ffd84a'}}>{label}</div> : null}
    </AbsoluteFill>
  </Layer>
);

/* ---------- Register timeline (scene 8) ---------- */
const REG = [
  ['১৯৩০', 'ইব্রাহিম শেখ'],
  ['১৯৬২', 'করিম বক্স'],
  ['১৯৯৪', 'লতিফ মিয়া'],
];
export const Timeline: FC<{a: number; b: number; times: number[]}> = ({a, b, times}) => {
  const g = useG();
  const card = (i: number, y: number) => {
    const t = times[i];
    if (g < t) return null;
    const p = pop(g, t);
    return (
      <div key={i} style={{position: 'absolute', left: 90, right: 90, top: y, height: 250, background: '#f6ecd0', border: `6px solid ${O}`, borderRadius: 28, transform: `scale(${p})`, display: 'flex', alignItems: 'center', padding: '0 40px', boxShadow: '0 12px 0 rgba(0,0,0,.4)'}}>
        <Sfx n="pop" t={t} v={0.2} />
        <div style={{...base, fontSize: 110, color: '#b3262e', width: 330}}>{REG[i][0]}</div>
        <div style={{...base, fontSize: 44, color: O, lineHeight: 1.3}}>সাত নম্বর খোপ<br />অজ্ঞাতপরিচয় · খোলা চোখ<br /><span style={{color: '#2a5db0'}}>সহকারী: {REG[i][1]}</span></div>
      </div>
    );
  };
  const arrow = (i: number, y: number) => g >= times[i] ? (
    <div key={`a${i}`} style={{position: 'absolute', left: 0, width: '100%', top: y, textAlign: 'center', ...base, fontSize: 50, color: '#ffd84a', opacity: ramp(g, times[i], times[i] + 0.4)}}>▼ +৩২ বছর</div>
  ) : null;
  return (
    <Layer a={a} b={b} fade={0.4}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #3a2e22 0%, #17110b 100%)'}}>
        <div style={{position: 'absolute', top: 120, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24}}>
          <Icon n="book" size={120} /><div style={{...base, fontSize: 68, color: '#f6ecd0'}}>চাচার পুরনো রেজিস্টার</div>
        </div>
        {card(0, 320)}{arrow(1, 584)}{card(1, 660)}{arrow(2, 924)}{card(2, 1000)}
        {g >= times[3] ? (
          <div style={{position: 'absolute', left: 90, right: 90, top: 1330, height: 250, border: '8px dashed #ff4a4a', borderRadius: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30, transform: `scale(${pop(g, times[3])})`, background: 'rgba(255,60,60,.12)'}}>
            <Sfx n="sting" t={times[3]} v={0.25} />
            <div style={{...base, fontSize: 120, color: '#ff4a4a'}}>২০২৬ ?</div>
          </div>
        ) : null}
        <Stamp x={540} y={1700} a={times[4]} b={b} text="মানে এ বছরই!" size={76} />
      </AbsoluteFill>
    </Layer>
  );
};

/* ---------- Flow of the "mark" (scene 10) ---------- */
const FLOW: [string, IconName][] = [
  ['৭ সেকেন্ডের বেশি চোখে চোখ', 'eye'],
  ['সে চিহ্নিত', 'warn'],
  ['২–৩ দিন বেঁচে থাকে', 'calendar'],
  ['খোলা চোখ নিয়ে মৃত্যু', 'cross'],
  ['তার চোখও আরেকজনকে চিহ্নিত করে', 'eye'],
];
export const FlowA: FC<{a: number; b: number; times: number[]}> = ({a, b, times}) => {
  const g = useG();
  return (
    <Layer a={a} b={b} fade={0.4}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #3a1218 0%, #12060a 100%)'}}>
        <div style={{...base, position: 'absolute', top: 100, width: '100%', textAlign: 'center', fontSize: 70, color: '#ff8a8a'}}>চিহ্নিত হওয়ার চেইন</div>
        {FLOW.map(([txt, ic], i) => {
          const t = times[i];
          if (g < t) return null;
          const p = pop(g, t);
          return (
            <React.Fragment key={i}>
              <Sfx n="pop" t={t} v={0.22} />
              <div style={{position: 'absolute', left: 70, right: 70, top: 260 + i * 292, height: 200, background: i === 1 ? '#7a1b25' : '#2b2330', border: `6px solid ${i === 1 ? '#ff5a6a' : '#f2e9ff'}`, borderRadius: 30, display: 'flex', alignItems: 'center', padding: '0 34px', gap: 30, transform: `scale(${p})`}}>
                <Icon n={ic} size={120} />
                <div style={{...base, fontSize: 56, color: '#fff', lineHeight: 1.25}}>{txt}</div>
              </div>
              {i < 4 && g >= times[i + 1] - 0.2 ? <div style={{position: 'absolute', left: 0, width: '100%', textAlign: 'center', top: 452 + i * 292, ...base, fontSize: 60, color: '#ff8a8a'}}>▼</div> : null}
            </React.Fragment>
          );
        })}
      </AbsoluteFill>
    </Layer>
  );
};

export const Growth: FC<{a: number; b: number; times: number[]}> = ({a, b, times}) => {
  const g = useG();
  const stage = times.filter((t) => g >= t).length; // 0..3
  const N = [1, 10, 100, 400][stage];
  const lab = ['১ জন', '১০ জন', '১০০ জন', 'পুরো উপজেলা'][stage];
  const cols = [1, 5, 10, 20][stage];
  const cell = [0, 130, 70, 38][stage] || 200;
  const w = cols * cell;
  return (
    <Layer a={a} b={b} fade={0.4}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #3a1218 0%, #0e0508 100%)'}}>
        <Sfx n="heart" t={times[0]} v={0.3} />
        <div style={{...base, position: 'absolute', top: 170, width: '100%', textAlign: 'center', fontSize: 110, color: '#ff6a6a'}}>{lab}</div>
        <div style={{position: 'absolute', left: (1080 - w) / 2, top: 560, width: w, display: 'flex', flexWrap: 'wrap'}}>
          {Array.from({length: N}, (_, i) => (
            <div key={`${stage}-${i}`} style={{width: cell, height: cell, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ramp(g, times[Math.max(0, stage - 1)] + (i / N) * 0.8, times[Math.max(0, stage - 1)] + 0.2 + (i / N) * 0.8) || (stage === 0 ? 1 : 0)}}>
              <div style={{width: cell * 0.62, height: cell * 0.62, borderRadius: '50%', background: '#050505', border: '3px solid #ff4a5a', boxShadow: '0 0 12px #ff4a5a88'}} />
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </Layer>
  );
};

/* ---------- Who can close the eyes? ---------- */
export const Choice: FC<{a: number; b: number; times: number[]}> = ({a, b, times}) => {
  const g = useG();
  const rows: [string, IconName][] = [['শুধু দয়ায়', 'check'], ['ভয়ে না', 'cross'], ['কর্তব্যে না', 'cross']];
  return (
    <Layer a={a} b={b} fade={0.4}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #20304a 0%, #0a0f1a 100%)'}}>
        <div style={{...base, position: 'absolute', top: 190, width: '100%', textAlign: 'center', fontSize: 78, color: '#ffe48a'}}>চোখ বন্ধ করবে কে?</div>
        {rows.map(([txt, ic], i) => g >= times[i] ? (
          <div key={i} style={{position: 'absolute', left: 90, right: 90, top: 480 + i * 330, height: 250, borderRadius: 32, border: `6px solid ${i === 0 ? '#2fb26a' : '#e04545'}`, background: i === 0 ? 'rgba(47,178,106,.18)' : 'rgba(224,69,69,.14)', display: 'flex', alignItems: 'center', gap: 40, padding: '0 50px', transform: `scale(${pop(g, times[i])})`}}>
            <Sfx n={i === 0 ? 'chime' : 'clunk'} t={times[i]} v={0.2} />
            <Icon n={ic} size={150} />
            <div style={{...base, fontSize: 84, color: '#fff'}}>{txt}</div>
          </div>
        ) : null)}
      </AbsoluteFill>
    </Layer>
  );
};

/* ---------- The line of keepers ---------- */
export const Chain: FC<{a: number; b: number; times: number[]}> = ({a, b, times}) => {
  const g = useG();
  // times: [latif, karim, ibrahim, gap, one]
  const nodes: [string, string, number, number][] = [['ইব্রাহিম শেখ', '১৯৩০', 420, times[2]], ['করিম বক্স', '১৯৬২', 770, times[1]], ['লতিফ মিয়া', '১৯৯৪', 1120, times[0]]];
  return (
    <Layer a={a} b={b} fade={0.4}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #243040 0%, #080b12 100%)'}}>
        <div style={{...base, position: 'absolute', top: 150, width: '100%', textAlign: 'center', fontSize: 70, color: '#ffe48a'}}>যে চোখ বন্ধ করে, সে জেগে থাকে</div>
        {nodes.map(([nm, yr, y, t], i) => g >= t ? (
          <div key={i} style={{position: 'absolute', left: 100, right: 100, top: y, height: 240, background: '#16202c', border: '6px solid #9fc4ff', borderRadius: 30, display: 'flex', alignItems: 'center', gap: 36, padding: '0 40px', transform: `scale(${pop(g, t)})`}}>
            <Sfx n="pop" t={t} v={0.2} />
            <Icon n="eye" size={130} c="#050505" />
            <div><div style={{...base, fontSize: 100, color: '#ffd84a', lineHeight: 1}}>{yr}</div><div style={{...base, fontSize: 56, color: '#fff'}}>{nm}</div></div>
          </div>
        ) : null)}
        {g >= times[3] ? <div style={{...base, position: 'absolute', top: 1400, width: '100%', textAlign: 'center', fontSize: 62, color: '#9fc4ff', opacity: ramp(g, times[3], times[3] + 0.4)}}>প্রতি ৩২ বছর পর পর</div> : null}
        {g >= times[4] ? <div style={{...base, position: 'absolute', top: 1520, width: '100%', textAlign: 'center', fontSize: 62, color: '#ff8a8a', opacity: ramp(g, times[4], times[4] + 0.4)}}>একজন জেগে থাকে — যেন ও আর কাউকে দেখতে না পারে</div> : null}
      </AbsoluteFill>
    </Layer>
  );
};

/* ---------- Closing quote ---------- */
export const Quote: FC<{a: number; b: number; t1: number; t2: number}> = ({a, b, t1, t2}) => {
  const g = useG();
  return (
    <Layer a={a} b={b} fade={0.6}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #2b2418 0%, #050505 100%)'}}>
        <Sfx n="chime" t={t2} v={0.25} />
        <div style={{...base, position: 'absolute', top: 600, width: '100%', textAlign: 'center', fontSize: 70, color: '#c9c9c9', opacity: ramp(g, t1, t1 + 0.6) * (g >= t2 ? 0.45 : 1)}}>ওটা কোনো খালি খোপ নয়</div>
        <div style={{...base, position: 'absolute', top: 860, left: 60, right: 60, textAlign: 'center', fontSize: 104, lineHeight: 1.3, color: '#ffd98a', textShadow: '0 0 40px rgba(255,200,100,.5)', opacity: ramp(g, t2, t2 + 0.8), transform: `scale(${0.92 + 0.08 * ramp(g, t2, t2 + 1)})`}}>ওটা একজন মানুষের অপেক্ষা</div>
      </AbsoluteFill>
    </Layer>
  );
};
export {clamp};
