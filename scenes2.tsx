import React, {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {T, E, useG, at, ramp, clamp, useScene} from '../lib/time';
import {Cam, Stage, Dialogue, Captions, Pop, Stamp, NoteCard, NameBadge, LocPill, Sfx, Layer, mk, speaking, quietOf, Vig, SceneFade, Flash, Tint} from '../ui/Overlay';
import {Character, Expr} from '../ui/Character';
import {Bg} from '../ui/Bg';
import {Icon} from '../ui/Icons';
import {TrayCorpse, Broom, PhoneProp} from '../ui/Props';
import {EyeCloseup} from '../ui/EyeCloseup';
import {ClockMG, Timeline, FlowA, Growth, Choice, Chain} from '../ui/MG';
import {HT} from './common';

/* ===================== দৃশ্য ৬ ===================== */
export const S6: FC = () => {
  const g = useG();
  const id = 6;
  const {s: s0, e: s1} = useScene();
  const lines = mk(id, [
    {who: 'ghost', text: 'আসাদ।', a: 'আসাদ', an: 0, kind: 'ghost'},
    {who: 'ghost', text: 'আসাদ, আমার চোখে কিছু পড়েছে। একটু বন্ধ করে দাও।', a: 'আসাদ', an: 1, b: 'একটু বন্ধ করে দাও', kind: 'ghost'},
    {who: 'ghost', text: 'আসাদ।', a: 'আসাদ', an: 2, kind: 'ghost'},
    {who: 'asad', text: 'কে?', a: 'কে', kind: 'scream', hold: 0.8},
    {who: 'ghost', text: 'ধন্যবাদ।', a: 'ধন্যবাদ', kind: 'ghost'},
    {who: 'ghost', text: 'চোখ খোলো, আসাদ।', a: 'চোখ খোলো আসাদ', kind: 'ghost'},
    {who: 'asad', text: 'আ———!', a: 'আমি চিৎকার', kind: 'scream', hold: 1.2},
  ]);
  const t316 = T(id, 'তিনটা সতেরো');
  const tComp = T(id, 'কম্প্রেসর');
  const tH = T(id, 'সাত নম্বর খোপের হাতলটা');
  const tTray = T(id, 'ট্রে ধীরে ধীরে');
  const tSheet = T(id, 'সাদা চাদরটা');
  const tDrip = T(id, 'এক ফোঁটা');
  const tSix = T(id, 'ছয়টা খোপের');
  const tClosed = T(id, 'আমি চোখ বন্ধ করে');
  const tF = T(id, 'তারপর দুটো বরফ');
  const tScr = T(id, 'আমি চিৎকার');
  const open = ramp(g, tH, tH + 1);
  const out = ramp(g, tTray, tTray + 2.5);
  const pos = {asad: HT(180, 1640, 1.6), ghost: {x: 786, y: 970}};
  const tBreak = lines[3].t1;
  const quiet = [...quietOf(lines), [tBreak, tBreak + 2.3]] as [number, number][];
  return (
    <AbsoluteFill>
      <Cam z0={1.04} z1={1.1} shake={[[t316, t316 + 0.6, 10], [tSix, tSix + 2.5, 6], [tScr, tScr + 2.2, 16]]}>
        <Stage>
          <Bg kind="morgue" dark={0.38} open7={open} mist handle7={ramp(g, tH, tH + 1.2)} comp={g < tComp} shakeDrawers={g > tSix && g < tSix + 2.5} />
          <TrayCorpse out={out} sheet={out > 0 ? 1 - ramp(g, tSheet, tSheet + 1.2) : 0} talk={speaking(lines, g, 'ghost')} tear={g > tDrip} />
          <Character kind="asad" x={180} y={1640} s={1.6} expr={g > tScr ? 'surprised' : 'scared'} talk={speaking(lines, g, 'asad')} tremble={g > t316 ? 2.4 : 0.8} eyesClosed={g > tClosed && g < tScr} look={0.8} seed={7} sweat shadow={false} />
        </Stage>
        <Dialogue lines={lines} pos={pos} />
      </Cam>
      <ClockMG a={s0} b={tH + 0.2} m0={16} m1={17} t0={t316 - 0.5} t1={t316 + 0.2} label="কম্প্রেসর বন্ধ… নীরবতা" />
      <Flash a={t316} color="#ff3030" dur={0.5} />
      <Sfx n="powerdown" t={tComp} v={0.3} />
      <Sfx n="heart" t={t316} v={0.4} />
      <Sfx n="sting" t={t316 + 0.1} v={0.3} />
      <Sfx n="slide" t={tTray} v={0.3} />
      <Sfx n="drip" t={tDrip} v={0.3} />
      <Sfx n="sting" t={tSix} v={0.25} />
      <Sfx n="sting" t={tScr} v={0.35} />
      <Stamp x={540} y={560} a={tBreak} b={tBreak + 2.1} text="চতুর্থ নিয়ম ভাঙল!" />
      <Layer a={tF} b={tScr + 0.2} fade={0.4}><EyeCloseup skin="#b98456" mode="normal" lid={1 - 0.2 * ramp(g, tF + 2, tScr)} fingers={ramp(g, tF, tF + 2.2)} /></Layer>
      <Captions quiet={quiet} />
      <Vig /><SceneFade />
    </AbsoluteFill>
  );
};

/* ===================== দৃশ্য ৭ ===================== */
export const S7: FC = () => {
  const g = useG();
  const id = 7;
  const {s: s0} = useScene();
  const lines = mk(id, [
    {who: 'latif', text: 'তুমি সাড়া দিছো?', a: 'তুমি সাড়া দিছো'},
    {who: 'asad', text: 'শুধু একবার জিজ্ঞেস করেছিলাম, কে?', a: 'শুধু একবার', b: 'কে'},
    {who: 'latif', text: 'ওইটাই যথেষ্ট।', a: 'ওইটাই যথেষ্ট'},
    {who: 'latif', text: 'আজ দিনে ঘুমাইও না। আর কারও চোখে বেশি সময় তাকাইও না।', a: 'আজ দিনে ঘুমাইও না', b: 'তাকাইও না'},
  ]);
  const tGo = T(id, 'তিনি সাত নম্বর খোপের');
  const B = g >= tGo - 0.2;
  const out = ramp(g, tGo, tGo + 2);
  const cloth = ramp(g, T(id, 'একটা কালো কাপড়'), T(id, 'একটা কালো কাপড়') + 1.2);
  const wet = ramp(g, T(id, 'ভেজা দাগ'), T(id, 'ভেজা দাগ') + 1);
  const pos = B ? {latif: HT(500, 1180, 1.4), asad: HT(850, 1180, 1.4)} : {asad: HT(300, 1500, 1.7), latif: HT(780, 1500, 1.7)};
  return (
    <AbsoluteFill>
      <Cam>
        <Stage>
          <Bg kind="morgue" dark={0.7 * (1 - ramp(g, s0, s0 + 1.1))} open7={B ? 1 : 0} />
          {!B ? (
            <>
              <Character kind="asad" x={300} y={1500} s={1.7} expr="sad" talk={speaking(lines, g, 'asad')} look={0.4} seed={2} />
              <Character kind="latif" x={780} y={1500} s={1.7} expr="neutral" talk={speaking(lines, g, 'latif')} look={-0.4} seed={5} flip />
            </>
          ) : (
            <>
              <Character kind="latif" x={500} y={1180} s={1.4} expr="neutral" talk={speaking(lines, g, 'latif')} look={0.3} seed={5} shadow={false} />
              <Character kind="asad" x={850} y={1180} s={1.4} expr="tired" look={-0.5} seed={2} shadow={false} />
              <TrayCorpse out={out} cloth={cloth} wet={wet} />
            </>
          )}
        </Stage>
        <Dialogue lines={lines} pos={pos} />
      </Cam>
      <Sfx n="buzz" t={s0 + 0.1} v={0.3} />
      <Sfx n="powerup" t={s0 + 0.3} v={0.25} />
      <Sfx n="slide" t={tGo} v={0.25} />
      <Sfx n="drip" t={T(id, 'ভেজা দাগ')} v={0.25} />
      <Captions quiet={quietOf(lines)} />
      <Vig /><SceneFade />
    </AbsoluteFill>
  );
};

/* ===================== দৃশ্য ৮ ===================== */
export const S8: FC = () => {
  const g = useG();
  const id = 8;
  const {e: s1} = useScene();
  const lines = mk(id, [{who: 'rokeya', text: 'বাবা, আন্নের কি শরীর খারাপ?', a: 'বাবা আন্নের', b: 'শরীর খারাপ'}]);
  const tB = T(id, 'এক মুহূর্তের'), tBe = T(id, 'আমি পলক ফেলতেই');
  const tR = T(id, 'বিকেলে চাচার ঘরে');
  const times = [T(id, 'উনিশশো ত্রিশ'), T(id, 'উনিশশো বাষট্টি'), T(id, 'উনিশশো চুরানব্বই'), T(id, 'পরেরটা'), T(id, 'মানে এ বছরই')];
  const pos = {asad: HT(300, 1500, 1.7), rokeya: HT(770, 1500, 1.7)};
  return (
    <AbsoluteFill>
      <Cam>
        <Stage>
          <Bg kind="day" />
          <Character kind="asad" x={300} y={1500} s={1.7} expr={at<Expr>(g, [[T(id, 'আমি তার চোখের'), 'scared'], [tBe, 'surprised']], 'tired')} look={0.7} seed={2} sweat={g > tB && g < tBe} />
          <Character kind="rokeya" x={770} y={1500} s={1.7} expr="smile" talk={speaking(lines, g, 'rokeya')} black={g > tB && g < tBe + 0.1} look={-0.5} seed={9} flip hold={<Broom />} />
        </Stage>
        <Dialogue lines={lines} pos={pos} />
      </Cam>
      <LocPill a={0.3} b={3.5} text="সকাল — স্বাস্থ্য কমপ্লেক্স" />
      <NameBadge x={770} y={690} a={T(id, 'রোকেয়া খালা')} b={T(id, 'রোকেয়া খালা') + 3.5} text="রোকেয়া খালা · ঝাড়ুদার" color="#1f6b43" />
      <Layer a={tB} b={tBe + 0.3} fade={0.15}><EyeCloseup skin="#a8794f" mode="black" /></Layer>
      <Sfx n="glitch" t={tB} v={0.3} />
      <Sfx n="sting" t={tB + 0.1} v={0.3} />
      <Timeline a={tR} b={s1} times={times} />
      <Captions quiet={[...quietOf(lines), [tR, s1]]} />
      <Vig /><SceneFade />
    </AbsoluteFill>
  );
};

/* ===================== দৃশ্য ৯ ===================== */
export const S9: FC = () => {
  const g = useG();
  const id = 9;
  const {s: s0, e: s1} = useScene();
  const tCrash = T(id, 'জিপ দুর্ঘটনায়'), tEye = T(id, 'শুধু চোখ দুটো'), tDoc = T(id, 'ডাক্তার কোনোভাবেই');
  const lid = g > tDoc ? 0.42 * Math.abs(Math.sin((g - tDoc) * 3)) : 0;
  return (
    <AbsoluteFill>
      <Cam>
        <Stage>
          <Bg kind="day" warm={0.18} />
          <Character kind="asad" x={540} y={1500} s={1.9} expr={g > tCrash ? 'scared' : 'neutral'} arms={[8, 150]} hold={<PhoneProp />} look={0.2} seed={2} tremble={g > tCrash ? 1.4 : 0} />
        </Stage>
      </Cam>
      <Sfx n="ring" t={s0 + 0.2} v={0.3} />
      <Pop x={840} y={620} a={T(id, 'থানা থেকে ফোন')} b={T(id, 'থানা থেকে ফোন') + 2.5} s={1.2}><Icon n="phone" size={170} /></Pop>
      <Stamp x={540} y={520} a={tCrash} b={tCrash + 2.6} text="জিপ দুর্ঘটনা" color="#d98a00" />
      <Stamp x={540} y={520} a={T(id, 'মৃত')} b={T(id, 'মৃত') + 2} text="মৃত" />
      <Layer a={tEye} b={s1} fade={0.4}><EyeCloseup skin="#c8956a" mode="normal" lid={lid} mustache look={0} /></Layer>
      <Sfx n="sting" t={tEye} v={0.28} />
      <Stamp x={540} y={1500} a={tDoc} b={s1} text="চোখ বন্ধ হয় না" />
      <Captions quiet={[[tCrash, tCrash + 2.9], [T(id, 'মৃত'), T(id, 'মৃত') + 2.3], [tDoc, s1]]} />
      <Vig /><SceneFade />
    </AbsoluteFill>
  );
};

/* ===================== দৃশ্য ১০ ===================== */
export const S10: FC = () => {
  const g = useG();
  const id = 10;
  const lines = mk(id, [
    {who: 'latif', text: 'বত্রিশ বছর, বাবা। একবারও চোখ বন্ধ করতে পারি নাই।', a: 'বত্রিশ বছর বাবা', b: 'করতে পারি নাই'},
    {who: 'latif', text: 'গ্রামের লোকে বলে, যে লাশ চোখ খুইলা মরে, সে কাউকে খোঁজে।', a: 'গ্রামের লোকে বলে', b: 'কাউকে খোঁজে'},
    {who: 'latif', text: 'আসল কথা আরও কঠিন। ওরা খোঁজে না, ওরা দেখে।', a: 'আসল কথা আরও কঠিন', b: 'ওরা দেখে'},
    {who: 'asad', text: 'এসআই রুবেলের খোলা চোখ…', a: 'আমার চোখের সামনে এসআই', b: 'ভেসে উঠল', kind: 'think'},
    {who: 'asad', text: 'আর আমি?', a: 'আর আমি'},
    {who: 'latif', text: 'তুমি দশ সেকেন্ড চাইছিলা, আর সাড়াও দিছো।', a: 'তুমি দশ সেকেন্ড', b: 'সাড়াও দিছো'},
    {who: 'asad', text: 'ঠেকানোর উপায় আছে?', a: 'ঠেকানোর উপায় আছে'},
    {who: 'latif', text: 'আছে। ওই লাশের চোখ বন্ধ করা।', a: 'আছে ওই লাশের', b: 'চোখ বন্ধ করা'},
    {who: 'asad', text: 'তারপর?', a: 'তারপর তারপর'},
    {who: 'latif', text: 'তারপর ওর চোখ বন্ধ হইবো, আর যারা চিহ্নিত আছিল সবাই ছুটি পাইবো।', a: 'ওর চোখ বন্ধ হইবো', b: 'ছুটি পাইবো'},
    {who: 'latif', text: 'আর যে বন্ধ করছে, তার চোখ আর কোনোদিন বন্ধ হইবো না।', a: 'যে বন্ধ করছে', b: 'বন্ধ হইবো না'},
    {who: 'asad', text: 'আপনি ছুটি চান?', a: 'আপনি ছুটি চান'},
    {who: 'latif', text: 'হ, আমি আর পারি না বাবা। আমার ছয়টা শিশি বাকি।', a: 'আমি আর পারি না', b: 'শিশি বাকি'},
    {who: 'asad', text: 'আপনি আমাকে এই জন্যই এখানে এনেছিলেন, তাই না? আপনি আমাকে ফাঁদে ফেলেছেন।', a: 'আপনি আমাকে এই জন্যই', b: 'ফাঁদে ফেলেছেন'},
    {who: 'latif', text: 'হ বাবা, আমি বিজ্ঞাপন দিছিলাম, দয়ালু মনের মানুষ দরকার।', a: 'হ বাবা আমি', b: 'মানুষ দরকার'},
    {who: 'latif', text: 'তুমি প্রথম দিনেই একটা বাচ্চার লাশের পা থাইকা কাদা মুছছিলা। আমি বুঝছিলাম, তুমি দয়ালু।', a: 'তুমি প্রথম দিনেই', b: 'তুমি দয়ালু'},
  ]);
  const tGl = T(id, 'কালো চশমাটা খুললেন');
  const eyeA = T(id, 'আমি প্রথমবার'), eyeB = E(id, 'নামছে না') + 0.6;
  const flowA = T(id, 'যার চোখে চোখ'), flowB = E(id, 'আরেকজনকে চিহ্নিত করে') + 0.8;
  const flow = [flowA, T(id, 'সে চিহ্নিত'), T(id, 'দুই তিন দিন'), T(id, 'খোলা চোখ নিয়া মরে'), T(id, 'আর তার চোখও')];
  const grA = T(id, 'একটা লাশ থাইকা'), grB = E(id, 'পুরা উপজেলা') + 1.2;
  const gr = [T(id, 'থাইকা দশটা'), T(id, 'থাইকা শত'), T(id, 'পুরা উপজেলা')];
  const chA = T(id, 'কিন্তু যে কেউ না'), chB = E(id, 'কর্তব্যে না') + 1.4;
  const ch = [T(id, 'শুধু দয়ায়'), T(id, 'ভয়ে না'), T(id, 'কর্তব্যে না')];
  const kA = T(id, 'আমি করছি'), kB = E(id, 'দেখতে না পারে') + 1.2;
  const kc = [kA, T(id, 'করিম বক্স'), T(id, 'ইব্রাহিম শেখ'), T(id, 'বত্রিশ বছর পর পর'), T(id, 'একজন জায়গা')];
  const tMark = T(id, 'সাড়াও দিছো'), tSix = T(id, 'ছয়টা শিশি');
  const aExpr = at<Expr>(g, [[T(id, 'আমার চোখের সামনে'), 'scared'], [lines[13].t0 - 0.5, 'angry'], [lines[15].t0 - 0.5, 'sad']], 'neutral');
  const pos = {asad: HT(280, 1500, 1.75), latif: HT(800, 1500, 1.75)};
  const mg: [number, number][] = [[flowA, flowB], [grA, grB], [chA, chB], [kA, kB], [eyeA, eyeB]];
  const quiet = [...quietOf(lines), ...mg, [tMark, tMark + 2.6], [tSix, tSix + 3.2]] as [number, number][];
  return (
    <AbsoluteFill>
      <Cam>
        <Stage>
          <Bg kind="room" />
          <Character kind="asad" x={280} y={1500} s={1.75} expr={aExpr} talk={speaking(lines, g, 'asad')} look={0.7} seed={2} tremble={g > lines[13].t0 - 0.5 && g < lines[13].t1 ? 1.2 : 0} />
          <Character kind="latif" x={800} y={1500} s={1.75} expr="tired" talk={speaking(lines, g, 'latif')} look={-0.5} seed={5} flip glassesOff={g >= tGl} tear={g > lines[15].t0} />
        </Stage>
        <Dialogue lines={lines} pos={pos} />
      </Cam>
      <LocPill a={0.3} b={4} text="লতিফ চাচার ঘর — রাত ১০টা" />
      <Pop x={540} y={980} a={T(id, 'প্রতিটার গায়ে')} b={T(id, 'প্রতিটার গায়ে') + 2.6} s={1.1}><Icon n="bottle" size={180} /></Pop>
      <Layer a={eyeA} b={eyeB} fade={0.4}><EyeCloseup mode="red" skin="#a8794f" lid={0.5 + 0.02 * Math.sin(g * 9)} /></Layer>
      <Sfx n="sting" t={eyeA} v={0.25} />
      <Pop x={540} y={1000} a={T(id, 'একবারও')} b={T(id, 'একবারও') + 2.5} s={1.1}><Icon n="eye" size={190} c="#7b2d2d" /></Pop>
      <FlowA a={flowA} b={flowB} times={flow} />
      <Growth a={grA} b={grB} times={gr} />
      <Stamp x={540} y={1000} a={tMark} b={tMark + 2.4} text="চিহ্নিত!" />
      <Pop x={540} y={1000} a={T(id, 'সাত সেকেন্ড')} b={E(id, 'দশ সেকেন্ড', 1)} s={1.1}><Icon n="clock" size={190} /></Pop>
      <Choice a={chA} b={chB} times={ch} />
      <Chain a={kA} b={kB} times={kc} />
      <NoteCard x={540} y={1050} a={tSix} b={tSix + 3} title="৬টি শিশি বাকি" icon={<Icon n="bottle" size={100} />} />
      <Captions quiet={quiet} />
      <Vig /><SceneFade />
    </AbsoluteFill>
  );
};
