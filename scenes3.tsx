import React, {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {T, E, useG, at, ramp, clamp, useScene} from '../lib/time';
import {Cam, Stage, Dialogue, Captions, Pop, Stamp, NoteCard, NameBadge, LocPill, Sfx, Layer, mk, speaking, quietOf, Vig, SceneFade, Tint} from '../ui/Overlay';
import {Character, Expr} from '../ui/Character';
import {Bg} from '../ui/Bg';
import {Icon} from '../ui/Icons';
import {TrayCorpse, Bag, Cup} from '../ui/Props';
import {EyeCloseup} from '../ui/EyeCloseup';
import {RulesBoard, Quote, ClockFace, ClockMG} from '../ui/MG';
import {HT} from './common';

/* ===================== দৃশ্য ১১ ===================== */
export const S11: FC = () => {
  const g = useG();
  const id = 11;
  const tWalk = T(id, 'রাস্তায় যার দিকেই'), tClose = T(id, 'আমি চোখ বন্ধ করে'), tBack = T(id, 'শেষে আমি ফিরে');
  const c = ramp(g, tWalk, T(id, 'তবু বুঝতে') + 3);
  const L = (a: number, b: number) => a + (b - a) * c;
  const ex = [
    {x: L(330, 300), y: 1230, s: 1.0, v: 2, n: 'পথচারী', t: T(id, 'পথচারী')},
    {x: L(700, 690), y: 1250, s: 1.1, v: 3, n: 'মা', t: T(id, 'মায়ের হাত ধরে')},
    {x: L(830, 800), y: 1275, s: 0.65, v: 4, n: 'ছোট্ট মেয়ে', t: T(id, 'মায়ের হাত ধরে') + 0.8},
    {x: L(940, 760), y: 1370, s: 1.35, v: 1, n: 'চায়ের দোকানি', t: T(id, 'চায়ের দোকানি')},
    {x: L(140, 330), y: 1380, s: 1.35, v: 0, n: 'রিকশাওয়ালা', t: T(id, 'রিকশাওয়ালা')},
  ];
  const street = g < tBack;
  const tBlack = T(id, 'তার চোখ কালো');
  return (
    <AbsoluteFill>
      <Cam>
        <Stage>
          {street ? (
            <>
              <Bg kind="street" />
              {g > tWalk - 0.5 ? ex.map((e, i) => <Character key={i} kind="extra" variant={e.v} x={e.x} y={e.y} s={e.s} black expr="blank" look={e.x < 540 ? 0.8 : -0.8} seed={i * 3} shadow={false} />) : null}
              <Character kind="asad" x={540} y={1560} s={2.0} expr="scared" hold={<Bag />} eyesClosed={g > tClose} tremble={g > tWalk ? 1.6 : 0.5} sweat seed={2} />
            </>
          ) : (
            <>
              <Bg kind="exterior" />
              <rect x={250} y={1380} width={580} height={100} fill="#8d949a" stroke="#222" strokeWidth={5} />
              <rect x={200} y={1440} width={680} height={60} fill="#757c82" stroke="#222" strokeWidth={5} />
              <Character kind="asad" x={540} y={1620} s={1.9} expr="sad" sit bob={0.5} look={0.3} seed={2} shadow={false} />
            </>
          )}
        </Stage>
      </Cam>
      {street ? ex.map((e, i) => <NameBadge key={i} x={e.x} y={e.y - 436 * e.s - 50} a={e.t} b={e.t + 2.2} text={e.n} color="#444" />) : null}
      <LocPill a={0.3} b={3.2} text="রাত ১১:৩০ — রাস্তা" />
      <LocPill a={tBack} b={tBack + 3} text="মর্গের দরজার সিঁড়ি" />
      <Stamp x={540} y={560} a={tBlack} b={tBlack + 2.4} text="সবার চোখ কালো" />
      <Sfx n="heart" t={tBlack} v={0.35} />
      <Sfx n="sting" t={tBlack} v={0.22} />
      <Tint a={tClose} b={tBack} color="#000" alpha={0.45} />
      <Captions quiet={[[tBlack, tBlack + 2.7]]} />
      <Vig /><SceneFade />
    </AbsoluteFill>
  );
};

/* ===================== দৃশ্য ১২ ===================== */
export const S12: FC = () => {
  const g = useG();
  const id = 12;
  const {s: s0, e: s1} = useScene();
  const lines = mk(id, [
    {who: 'ghost', text: 'আসাদ, একটু বন্ধ করে দাও।', a: 'আসাদ একটু বন্ধ করে দাও', kind: 'ghost'},
    {who: 'asad', text: 'ঘুমাও, অনেক জেগেছ।', a: 'ঘুমাও অনেক জেগেছ'},
    {who: 'asad', text: 'শিশুর পা থেকে কাদা মুছে দিয়েছিলাম…', a: 'প্রথম দিন', b: 'মুছে দিয়েছিলাম', kind: 'think'},
    {who: 'asad', text: 'বৃদ্ধার মুখের কাপড় ঠিক করে দিয়েছিলাম…', a: 'একজন বৃদ্ধার', b: 'ঠিক করে দিয়েছিলাম', kind: 'think'},
  ]);
  const t317 = T(id, 'তিনটা সতেরো'), tHand = T(id, 'হাতলটা'), tTray = T(id, 'ট্রে বেরিয়ে');
  const tCloth = T(id, 'কালো কাপড়টা');
  const tL = T(id, 'আমি চাচার দিকে'), tTear = T(id, 'তার চোখের কোণ');
  const tWalk = T(id, 'আমি উঠে লাশটার');
  const tFi = T(id, 'তারপর দুই আঙুলে'), tFiB = E(id, 'পাতা উঠল না') + 1.2;
  const tRes = T(id, 'আবার চালু হলো'), tSix = T(id, 'ছয়টা খোপের'), tCalm = T(id, 'তারপর সবকিছু শান্ত');
  const out = ramp(g, tTray, tTray + 2);
  const ax = 880 - 240 * ramp(g, tWalk, tWalk + 2.2);
  const lid = ramp(g, tFi + 0.5, tFi + 1.9);
  const pos = {asad: HT(ax, 1180, 1.4), ghost: {x: 757, y: 1029}};
  const talkAsad = speaking(lines, g, 'asad');
  return (
    <AbsoluteFill>
      <Cam shake={[[t317, t317 + 0.5, 8]]}>
        <Stage>
          <Bg kind="morgue" dark={0.25 * (1 - ramp(g, tCalm, tCalm + 2))} bench open7={ramp(g, tHand, tHand + 1)} handle7={ramp(g, tHand, tHand + 1)} comp={g < t317 || g >= tRes} shakeDrawers={g > tSix && g < tSix + 2} mist />
          <Character kind="asad" x={ax} y={1180} s={1.4} expr={at<Expr>(g, [[tL, 'sad'], [tWalk, 'sad']], 'scared')} talk={talkAsad} arms={[8, talkAsad ? 70 : 8]} look={-0.5} seed={2} shadow={false} />
          <TrayCorpse out={out} s={1.5} slab={1260} cloth={out > 0 ? 1 - ramp(g, tCloth, tCloth + 1) : 0} talk={speaking(lines, g, 'ghost')} eyesClosed={g > tFi + 1.8} />
          <Character kind="latif" x={250} y={1614} s={1.6} sit expr={g > tTear ? 'sad' : 'tired'} cloth={g < tL} glassesOff={g >= tL} tear={g > tTear} look={0.6} seed={5} bob={0.4} shadow={false} />
        </Stage>
        <Dialogue lines={lines} pos={pos} />
      </Cam>
      <Layer a={s0} b={T(id, 'তারপর সেই গলা')} fade={0.3}><ClockFace x={880} y={330} size={300} m0={12} m1={17} t0={T(id, 'রাত তিনটা বারো')} t1={t317} /></Layer>
      <Layer a={tFi} b={tFiB} fade={0.4}><EyeCloseup mode="black" skin="#cfd3c6" lid={lid} fingers={ramp(g, tFi, tFi + 1.2)} /></Layer>
      <Sfx n="powerdown" t={t317} v={0.25} />
      <Sfx n="slide" t={tTray} v={0.3} />
      <Sfx n="heart" t={t317} v={0.35} />
      <Sfx n="chime" t={tFi + 1.9} v={0.3} />
      <Sfx n="powerup" t={tRes} v={0.3} />
      <Sfx n="sting" t={tSix} v={0.2} />
      <Tint a={tCalm} b={s1} color="#ffb25a" alpha={0.2} fade={1.5} />
      <Captions quiet={quietOf(lines)} />
      <Vig /><SceneFade />
    </AbsoluteFill>
  );
};

/* ===================== দৃশ্য ১৩ ===================== */
export const S13: FC = () => {
  const g = useG();
  const id = 13;
  const {s: s0, e: s1} = useScene();
  const tTry = T(id, 'তিনি চোখের পাতা'), tA1 = T(id, 'একবার'), tA2 = T(id, 'দুবার'), tCl = T(id, 'চোখ বন্ধ হলো');
  const tSm = T(id, 'মুখে অদ্ভুত'), tDawn = T(id, 'ভোরে বুঝলাম');
  const tAs = T(id, 'আমি নিজের চোখ'), tMir = T(id, 'আয়নার সামনে');
  let lid = 0.5;
  if (g >= tCl) lid = 0.5 + 0.5 * ramp(g, tCl, tCl + 1.2);
  else if (g >= tA1 && g < tA1 + 0.9) lid = 0.5 + 0.2 * Math.sin(((g - tA1) / 0.9) * Math.PI);
  else if (g >= tA2 && g < tA2 + 0.9) lid = 0.5 + 0.2 * Math.sin(((g - tA2) / 0.9) * Math.PI);
  const aLid = 0.55 * Math.abs(Math.sin((g - tAs) * 2.6));
  const dead = g >= tCl;
  const tB = T(id, 'বত্রিশ বছর পর প্রথমবার');
  return (
    <AbsoluteFill>
      <Cam>
        <Stage>
          <Bg kind="morgue" bench dark={0.15} />
          <Character kind="asad" x={800} y={1500} s={1.7} expr="sad" look={-0.7} seed={2} />
          <Character kind="latif" x={250} y={1614} s={1.6} sit glassesOff expr={g >= tSm ? 'smile' : 'tired'} eyesClosed={dead} hunch={dead ? 14 : 5} tear={dead} bob={dead ? 0 : 0.5} look={0.4} seed={5} shadow={false} />
        </Stage>
      </Cam>
      <Layer a={tTry} b={tSm} fade={0.3}><EyeCloseup mode="red" skin="#a8794f" lid={lid} /></Layer>
      <Sfx n="sting" t={tA1} v={0.2} />
      <Sfx n="chime" t={tCl + 0.6} v={0.3} />
      <Stamp x={540} y={560} a={tB} b={tB + 2.6} text="৩২ বছর পর প্রথমবার" color="#2fb26a" size={64} />
      <Stamp x={540} y={560} a={tDawn} b={tDawn + 2.8} text="লতিফ চাচা আর নেই" />
      <Tint a={tDawn - 0.5} b={tAs} color="#ffb25a" alpha={0.22} />
      <Layer a={tAs} b={tMir} fade={0.3}><EyeCloseup mode="normal" skin="#b98456" lid={aLid} /></Layer>
      <Layer a={tMir} b={s1} fade={0.5}><EyeCloseup mode="black" skin="#b98456" zoom={1 + 0.15 * ramp(g, tMir, s1)} /></Layer>
      <Sfx n="heart" t={tMir} v={0.35} />
      <Sfx n="sting" t={tMir + 0.1} v={0.3} />
      <Captions quiet={[[tB, tB + 2.9], [tDawn, tDawn + 3.1]]} />
      <Vig /><SceneFade />
    </AbsoluteFill>
  );
};

/* ===================== দৃশ্য ১৪ ===================== */
export const S14: FC = () => {
  const id = 14;
  const {s: s0, e: s1} = useScene();
  const er = T(id, 'শেষ নিয়মটা মুছে'), rw = T(id, 'আবার সেটাই লিখলাম');
  return (
    <AbsoluteFill>
      <RulesBoard a={s0} b={s1 + 1} times={[]} all erase={er} rewrite={rw} />
      <Quote a={T(id, 'কারণ এখন আমি জানি')} b={s1 + 1} t1={T(id, 'ওটা কোনো খালি')} t2={T(id, 'ওটা একজন')} />
      <Vig /><SceneFade />
    </AbsoluteFill>
  );
};

/* ===================== দৃশ্য ১৫ ===================== */
export const S15: FC = () => {
  const g = useG();
  const id = 15;
  const {s: s0} = useScene();
  const lines = mk(id, [
    {who: 'faysal', text: 'আপনি সব সময় কালো চশমা পরে থাকেন কেন?', a: 'আপনি সবসময় কালো চশমা', b: 'থাকেন কেন'},
    {who: 'asad', text: 'চোখ জ্বলে।', a: 'চোখ জ্বলে'},
  ]);
  const tF = T(id, 'চাকরির প্রথম দিনেই'), tTea = T(id, 'সন্ধ্যায় চা দিতে'), tFa = T(id, 'আজ সকালে');
  const tAd = T(id, 'সহকারী প্রয়োজন'), tAdB = E(id, 'অগ্রাধিকার পাবে') + 1.2;
  const fx = g < tTea ? 1250 - 460 * ramp(g, tFa, tFa + 3) : 790;
  const part = g < tF ? 1 : g < tTea ? 2 : 3;
  const swing = g >= tF && g < E(id, 'ঠিক করে দিল') ? 70 + 25 * Math.sin(g * 5) : 8;
  const pos = {asad: HT(300, 1500, 1.75), faysal: HT(790, 1500, 1.75)};
  return (
    <AbsoluteFill>
      <Cam>
        <Stage>
          {part === 1 ? (
            <>
              <Bg kind="exterior" warm={0.1} />
              <Character kind="asadOld" x={300} y={1500} s={1.75} expr="neutral" look={0.5} seed={2} />
              {g > tFa ? <Character kind="faysal" x={fx} y={1500} s={1.75} expr="smile" walk={fx > 795 ? 1 : 0} look={-0.5} seed={8} flip /> : null}
            </>
          ) : part === 2 ? (
            <>
              <Bg kind="morgue" open7={1} />
              <Character kind="asadOld" x={140} y={1180} s={1.3} expr="neutral" look={0.5} seed={2} shadow={false} />
              <Character kind="faysal" x={540} y={1180} s={1.4} expr="smile" arms={[8, swing]} look={0} seed={8} shadow={false} />
              <TrayCorpse out={1} plain />
            </>
          ) : (
            <>
              <Bg kind="morgue" />
              <Character kind="asadOld" x={300} y={1500} s={1.75} expr={at<Expr>(g, [[lines[1].t0, 'neutral']], 'think')} talk={speaking(lines, g, 'asad')} look={0.5} seed={2} />
              <Character kind="faysal" x={790} y={1500} s={1.75} expr={g > lines[1].t1 ? 'smile' : 'neutral'} talk={speaking(lines, g, 'faysal')} look={-0.5} seed={8} flip hold={<Cup />} />
            </>
          )}
        </Stage>
        <Dialogue lines={lines} pos={pos} />
      </Cam>
      <Stamp x={540} y={560} a={s0 + 0.4} b={s0 + 3} text="৩২ বছর পর" color="#2a8bd6" rot={-4} size={86} />
      <NameBadge x={300} y={700} a={T(id, 'আজ আমার বয়স')} b={T(id, 'আজ আমার বয়স') + 3} text="আসাদ · ৬৩ বছর" color="#2a8bd6" />
      <NoteCard x={540} y={620} a={tAd} b={tAdB} title="সহকারী প্রয়োজন" lines={['থাকা-খাওয়ার ব্যবস্থা আছে', 'দয়ালু মনের মানুষ অগ্রাধিকার পাবে']} rot={2} />
      <NameBadge x={790} y={700} a={T(id, 'ফয়সল নামে')} b={T(id, 'ফয়সল নামে') + 3} text="ফয়সল · ২৪" color="#e08a3a" />
      <Sfx n="chime" t={E(id, 'ঠিক করে দিল')} v={0.2} />
      <Captions quiet={[...quietOf(lines), [s0 + 0.4, s0 + 3.3], [tAd, tAdB]]} />
      <Vig /><SceneFade />
    </AbsoluteFill>
  );
};

/* ===================== দৃশ্য ১৬ ===================== */
export const S16: FC = () => {
  const g = useG();
  const id = 16;
  const {s: s0, e: s1} = useScene();
  const tH = T(id, 'হঠাৎ দেখি'), tC = T(id, 'আমি ঘড়ির'), tNo = T(id, 'এখনো তিনটা');
  return (
    <AbsoluteFill>
      <Cam z0={1.04} z1={1.1} shake={[[tNo, tNo + 1.6, 9]]}>
        <Stage>
          <Bg kind="morgue" dark={0.28} bench handle7={0.75 * ramp(g, tH, tH + 5)} />
          <Character kind="asadOld" x={250} y={1614} s={1.6} sit expr={g > tH ? 'scared' : 'neutral'} look={0.6} seed={2} shadow={false} bob={0.5} />
        </Stage>
      </Cam>
      <LocPill a={0.3} b={3} text="৩২ বছর পরের এক রাত" />
      <ClockMG a={tC} b={s1 + 1} m0={16} m1={16.95} t0={tC} t1={s1} />
      <Stamp x={540} y={1450} a={tNo} b={s1 + 1} text="এখনো ৩:১৭ বাজেনি!" size={74} />
      <Sfx n="tick" t={tC + 0.5} v={0.3} />
      <Sfx n="heart" t={tC + 1} v={0.4} />
      <Sfx n="sting" t={tNo} v={0.35} />
      <Captions quiet={[[tNo, s1 + 1]]} />
      <Vig /><SceneFade out />
    </AbsoluteFill>
  );
};
