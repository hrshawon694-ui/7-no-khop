import React, {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {T, E, useG, at, ramp, clamp} from '../lib/time';
import {Cam, Stage, Dialogue, Captions, Pop, Stamp, NoteCard, NameBadge, LocPill, Sfx, Layer, mk, speaking, quietOf, Vig, SceneFade, Tint} from '../ui/Overlay';
import {Character, Expr} from '../ui/Character';
import {Bg} from '../ui/Bg';
import {Icon} from '../ui/Icons';
import {Jeep, TrayCorpse} from '../ui/Props';
import {EyeCloseup} from '../ui/EyeCloseup';
import {RulesBoard, Countdown} from '../ui/MG';
import {HT} from './common';

/* ===================== দৃশ্য ১ ===================== */
export const S1: FC = () => {
  const g = useG();
  const id = 1;
  const tS = T(id, 'তৃতীয় মাসে'), tN = T(id, 'আমার নাম আসাদ'), tP = T(id, 'চার বছর'), tM = T(id, 'মাসে সাড়ে'), tD = T(id, 'আটটা স্টিলের');
  const expr = at<Expr>(g, [[T(id, 'সেদিন বুঝিনি'), 'scared'], [tN, 'neutral'], [tP, 'think'], [tM, 'smile']], 'surprised');
  const quiet: [number, number][] = [[tS, tS + 2.5], [tP, E(id, 'বসেছিলাম') + 0.8], [tM, E(id, 'ফ্রি') + 0.8]];
  return (
    <AbsoluteFill>
      <Cam>
        <Stage>
          <Bg kind="exterior" />
          <Character kind="asad" x={540} y={1480} s={1.9} expr={expr} tremble={g > T(id, 'সেদিন বুঝিনি') && g < tN ? 1.2 : 0} />
        </Stage>
      </Cam>
      <LocPill a={0.5} b={5} text="বিরামপুর উপজেলা স্বাস্থ্য কমপ্লেক্স — মর্গ" />
      <Stamp x={290} y={470} a={tS} b={tS + 2.2} text="৩য় মাস" color="#d98a00" rot={-8} />
      <Pop x={840} y={520} a={T(id, 'পাশ ফিরতে')} b={T(id, 'পাশ ফিরতে') + 2.6} s={1.3}><Icon n="eye" size={170} c="#050505" /></Pop>
      <Sfx n="sting" t={T(id, 'সেদিন বুঝিনি')} v={0.22} />
      <NameBadge x={540} y={600} a={tN} b={tN + 3.5} text="আসাদ · ৩১ বছর" color="#2a8bd6" />
      <NoteCard x={540} y={700} a={tP} b={E(id, 'বসেছিলাম') + 0.6} title="৪ বছর" lines={['ওষুধের দোকানে']} icon={<Icon n="bottle" size={90} />} />
      <NoteCard x={540} y={700} a={tM} b={E(id, 'ফ্রি') + 0.6} title="১২,৫০০ ৳ / মাস" lines={['থাকা-খাওয়া ফ্রি']} icon={<Icon n="coin" size={100} />} rot={3} />
      {Array.from({length: 8}, (_, i) => (
        <Pop key={i} x={130 + i * 117} y={560} a={tD + i * 0.28} b={E(id, 'কম্প্রেসর') + 1} s={0.9} sfx={i % 2 ? '' : 'pop'}><Icon n="drawer" size={96} /></Pop>
      ))}
      <Captions quiet={quiet} />
      <Vig /><SceneFade />
      <Sfx n="whoosh" t={0.1} v={0.15} />
    </AbsoluteFill>
  );
};

/* ===================== দৃশ্য ২ ===================== */
export const S2: FC = () => {
  const g = useG();
  const id = 2;
  const lines = mk(id, [
    {who: 'asad', text: 'কালো চশমা কেন?', a: 'কালো চশমা কেন'},
    {who: 'latif', text: 'চোখ জ্বলে।', a: 'চোখ জ্বলে'},
    {who: 'latif', text: 'আটটা খোপের একটা খালি না থাকলে সরকারি হিসাব মেলে না।', a: 'আটটা খোপের একটা', b: 'হিসাব মেলে না'},
  ]);
  const bA = T(id, 'মর্গের দরজার পাশে'), bB = E(id, 'ফাঁকা থাকবে') + 0.9;
  const rt = [T(id, 'প্রথম নিয়ম'), T(id, 'দ্বিতীয়'), T(id, 'তৃতীয়'), T(id, 'চতুর্থ'), T(id, 'পঞ্চম')];
  const tY = T(id, 'তিরিশ বছর'), tG = T(id, 'সারাক্ষণ কালো');
  const pos = {asad: HT(290, 1500, 1.75), latif: HT(790, 1500, 1.75)};
  const quiet = [...quietOf(lines), [bA, bB] as [number, number], [tY, tY + 2.6] as [number, number]];
  return (
    <AbsoluteFill>
      <Cam>
        <Stage>
          <Bg kind="morgue" />
          <Character kind="asad" x={290} y={1500} s={1.75} expr={at<Expr>(g, [[tG, 'neutral'], [lines[0].t0 - 1, 'think'], [rt[4], 'scared']], 'smile')} talk={speaking(lines, g, 'asad')} look={0.6} seed={1} />
          <Character kind="latif" x={790} y={1500} s={1.75} expr={at<Expr>(g, [[lines[1].t0, 'tired']], 'neutral')} talk={speaking(lines, g, 'latif')} look={-0.6} seed={4} flip />
        </Stage>
        <Dialogue lines={lines} pos={pos} />
      </Cam>
      <NameBadge x={790} y={680} a={T(id, 'লতিফ চাচা')} b={T(id, 'লতিফ চাচা') + 3.5} text="লতিফ চাচা · ৫৮" color="#7a6a4f" />
      <Stamp x={790} y={560} a={tY} b={tY + 2.3} text="৩০ বছর" color="#2a8bd6" rot={6} />
      <Pop x={790} y={520} a={tG + 1.5} b={tG + 4} s={1.1}><div style={{position: 'relative'}}><Icon n="eye" size={150} /><div style={{position: 'absolute', right: -20, bottom: -20}}><Icon n="cross" size={80} /></div></div></Pop>
      <RulesBoard a={bA} b={bB} times={rt} />
      <Sfx n="sting" t={rt[4]} v={0.22} />
      <Captions quiet={quiet} />
      <Vig /><SceneFade />
    </AbsoluteFill>
  );
};

/* ===================== দৃশ্য ৩ ===================== */
export const S3: FC = () => {
  const g = useG();
  const id = 3;
  const lines = mk(id, [
    {who: 'asad', text: 'কোথায় যাচ্ছেন?', a: 'কোথায় যাচ্ছেন'},
    {who: 'latif', text: 'কাজ আছে।', a: 'কাজ আছে'},
    {who: 'latif', text: 'তিনটা সতেরোর আগে ঘরে ঢুইকা দরজা বন্ধ করবা। আর যা-ই ঘটুক, কিছু করবা না।', a: 'তিনটা সতেরোর আগে', b: 'কিছু করবা না'},
    {who: 'asad', text: 'কী ঘটবে?', a: 'কী ঘটবে'},
    {who: 'latif', text: 'ফোনটা সঙ্গে রাইখো।', a: 'ফোনটা সঙ্গে রাইখো'},
  ]);
  const tExit = E(id, 'রাইখো') + 0.2;
  const lx = 770 + 620 * clamp((g - tExit) / 3.2);
  const pos = {asad: HT(300, 1500, 1.75), latif: HT(lx, 1500, 1.75)};
  return (
    <AbsoluteFill>
      <Cam>
        <Stage>
          <Bg kind="morgue" warm={0.12} />
          <Character kind="asad" x={300} y={1500} s={1.75} expr={at<Expr>(g, [[lines[3].t0, 'scared']], 'think')} talk={speaking(lines, g, 'asad')} look={0.7} seed={2} />
          <Character kind="latif" x={lx} y={1500} s={1.75} expr="tired" talk={speaking(lines, g, 'latif')} walk={g > tExit ? 1 : 0} look={-0.2} flip={g > tExit ? false : true} seed={5} />
        </Stage>
        <Dialogue lines={lines} pos={pos} />
      </Cam>
      <LocPill a={0.3} b={3.5} text="সন্ধ্যা — মর্গের ভেতর" />
      <Pop x={540} y={1010} a={lines[2].t0} b={lines[2].t0 + 2.8}><div style={{display: 'flex', alignItems: 'center', gap: 20}}><Icon n="clock" size={170} /><div style={{fontFamily: 'sans-serif', fontWeight: 800, fontSize: 90, color: '#ff5a5a', textShadow: '0 4px 0 #000'}}>৩:১৭</div></div></Pop>
      <Pop x={540} y={1010} a={lines[4].t0} b={lines[4].t0 + 2.4}><Icon n="phone" size={170} /></Pop>
      <Captions quiet={quietOf(lines)} />
      <Vig /><SceneFade />
    </AbsoluteFill>
  );
};

/* ===================== দৃশ্য ৪ ===================== */
export const S4: FC = () => {
  const g = useG();
  const id = 4;
  const s0 = 99.42;
  const tIn = T(id, 'আমি বললাম স্যার');
  const lines = mk(id, [
    {who: 'asad', text: 'স্যার, সব খোপ ভরা, শুধু সাত নম্বরটা খালি।', a: 'আমি বললাম স্যার', b: 'নম্বরটা খালি'},
    {who: 'rubel', text: 'তাহলে ওখানেই রাখেন। লাশের তো আর পছন্দ-অপছন্দ নাই।', a: 'তাহলে ওখানেই', b: 'অপছন্দ নাই'},
  ]);
  const tOpen = T(id, 'সাত নম্বর খোপের পাল্লা');
  const open = ramp(g, tOpen, tOpen + 1.5);
  const out = ramp(g, tOpen + 0.3, tOpen + 2.6);
  const inside = g >= tIn - 0.3;
  const jx = -350 + 680 * (1 - Math.pow(1 - clamp((g - s0) / 2.8), 3));
  const tEye = T(id, 'সবচেয়ে অস্বাভাবিক');
  const tU = T(id, 'অজ্ঞাতপরিচয়'), tI = T(id, 'শরীরে আঘাতের'), tK = T(id, 'ডাক্তার প্রাথমিকভাবে');
  const tags: [string, number, string][] = [
    ['হলুদ চেক শার্ট', T(id, 'হলুদ চেক শার্ট'), '#d9a400'], ['বাঁ কবজিতে লাল সুতো', T(id, 'বাঁ হাতের কবজিতে'), '#d23a3a'],
    ['পা দুটো আশ্চর্য রকম পরিষ্কার', T(id, 'পা দুটো আশ্চর্য'), '#2a8bd6'], ['কাদা-ধুলো কোথায়?', T(id, 'অথচ রেললাইনের'), '#7a4fd6'],
  ];
  const tagEnd = [tags[1][1], tags[2][1], tags[3][1], tEye];
  const pos = {asad: HT(800, 1180, 1.4), rubel: HT(300, 1180, 1.4)};
  const quiet = [...quietOf(lines), [tU, E(id, 'আঠাশ থেকে তিরিশ') + 0.8], [tI, tI + 2.8], [tK, E(id, 'স্ট্রোক') + 1.2]] as [number, number][];
  return (
    <AbsoluteFill>
      <Cam shake={[[tOpen, tOpen + 0.5, 5]]}>
        <Stage>
          {inside ? <Bg kind="morgue" open7={open} mist handle7={ramp(g, tOpen - 0.5, tOpen)} /> : <Bg kind="exterior" />}
          {!inside ? (
            <>
              <Jeep x={jx} y={1500} s={1.0} />
              <Character kind="rubel" x={760} y={1500} s={1.6} expr="neutral" talk={g > s0 + 3 && g < s0 + 9} look={-0.5} seed={3} flip />
              <Character kind="asad" x={950} y={1500} s={1.5} expr="think" look={-0.6} seed={6} />
            </>
          ) : (
            <>
              <Character kind="rubel" x={300} y={1180} s={1.4} expr="smile" talk={speaking(lines, g, 'rubel')} look={0.6} seed={3} shadow={false} />
              <Character kind="asad" x={800} y={1180} s={1.4} expr={at<Expr>(g, [[tOpen + 1, 'scared']], 'neutral')} talk={speaking(lines, g, 'asad')} look={-0.6} seed={6} shadow={false} />
              <TrayCorpse out={out} />
            </>
          )}
        </Stage>
        {inside ? <Dialogue lines={lines} pos={pos} /> : null}
      </Cam>
      <LocPill a={s0 + 0.3} b={s0 + 4} text="রাত ২:৪০ — মর্গের সামনে" />
      <Sfx n="engine" t={s0 + 0.1} v={0.25} />
      <Sfx n="slide" t={tOpen + 0.3} v={0.3} />
      <Sfx n="sting" t={tEye} v={0.3} />
      <NoteCard x={540} y={560} a={tU} b={E(id, 'আঠাশ থেকে তিরিশ') + 0.8} title="অজ্ঞাতপরিচয় যুবক" lines={['বয়স ২৮–৩০']} icon={<Icon n="warn" size={90} />} />
      <Stamp x={540} y={620} a={tI} b={tI + 2.6} text="আঘাতের দাগ নেই" color="#2a8bd6" />
      <Stamp x={540} y={620} a={tK} b={E(id, 'স্ট্রোক') + 1.1} text="স্ট্রোক?" color="#d98a00" rot={5} />
      {tags.map(([txt, t, c], i) => <NameBadge key={i} x={540} y={1400} a={t} b={tagEnd[i]} text={txt} color={c} />)}
      <Layer a={tEye} b={E(id, 'এমন হয় না') + 3} fade={0.5}><EyeCloseup mode="black" skin="#cfd3c6" /></Layer>
      <Captions quiet={quiet} />
      <Vig /><SceneFade />
    </AbsoluteFill>
  );
};

/* ===================== দৃশ্য ৫ ===================== */
export const S5: FC = () => {
  const g = useG();
  const id = 5;
  const lines = mk(id, [
    {who: 'rubel', text: 'দেখেন তো, মনে হচ্ছে জীবিত!', a: 'দেখেন তো', b: 'জীবিত'},
    {who: 'asad', text: 'স্যার, চোখের দিকে তাকাবেন না।', a: 'স্যার চোখের দিকে', b: 'তাকাবেন না'},
    {who: 'rubel', text: 'কেন? চোখে প্রেম আছে নাকি?', a: 'কেন চোখে প্রেম', b: 'আছে নাকি'},
    {who: 'rubel', text: 'কই? কিছুই তো হলো না।', a: 'কই কিছুই', b: 'হলো না'},
  ]);
  const tMove = T(id, 'আমি ধীরে ধীরে');
  const ax = 720 + 200 * ramp(g, tMove, tMove + 2.5);
  const cd = [T(id, 'এক'), T(id, 'দুই'), T(id, 'তিন'), T(id, 'চার'), T(id, 'সাত'), T(id, 'আট'), T(id, 'নয়'), T(id, 'দশ')];
  const cdA = cd[0] - 0.4, cdB = E(id, 'দশ') + 0.7;
  const tEyeA = T(id, 'আমার সঙ্গে'), tEyeB = E(id, 'ঘুরল', 0) + 0.6;
  const tc = [T(id, 'নামিয়ে দিলাম'), T(id, 'দ্বিতীয়বার'), T(id, 'তৃতীয়বার')];
  const to = [T(id, 'আবার উঠে গেল'), tc[1] + 0.9, tc[2] + 0.9];
  let lid = 0;
  tc.forEach((c, i) => { if (g >= c + 0.1 && g < to[i]) lid = ramp(g, c + 0.1, c + 0.5); });
  const tL = T(id, 'পুলিশ চলে'), tLb = E(id, 'একই ঘটনা') + 0.5;
  const tR = T(id, 'শেষবার যখন'), tRb = E(id, 'দেখছে') + 0.7;
  const tClose = T(id, 'খোপ বন্ধ করে');
  const out = 1 - ramp(g, tClose, tClose + 1.5);
  const look = ramp(g, tEyeA, E(id, 'ঘুরল', 0));
  const pos = {asad: HT(ax, 1180, 1.4), rubel: HT(300, 1180, 1.4)};
  const quiet = [...quietOf(lines), [cdA, cdB]] as [number, number][];
  const police = g < tL;
  return (
    <AbsoluteFill>
      <Cam fy={1000} shake={[[tClose, tClose + 0.4, 6]]}>
        <Stage>
          <Bg kind="morgue" open7={out > 0.1 ? 1 : 0} mist={out > 0.5} />
          {police ? <Character kind="rubel" x={300 + 120 * ramp(g, T(id, 'এসআই রুবেল'), T(id, 'এসআই রুবেল') + 1.5)} y={1180} s={1.4} expr="smile" talk={speaking(lines, g, 'rubel')} look={0.5} seed={3} shadow={false} /> : null}
          <Character kind="asad" x={ax} y={1180} s={1.4} expr={at<Expr>(g, [[tMove, 'scared'], [cd[4], 'scared']], 'neutral')} talk={speaking(lines, g, 'asad')} tremble={g > cd[0] && g < cdB ? 1.5 : 0} look={-0.6} seed={6} shadow={false} sweat={g > cd[0] && g < cdB} />
          <TrayCorpse out={out} />
        </Stage>
        <Dialogue lines={lines} pos={pos} />
      </Cam>
      <Countdown a={cdA} b={cdB} times={cd} />
      <Layer a={tEyeA} b={tEyeB} fade={0.3}><EyeCloseup mode="black" look={look} /></Layer>
      <Layer a={tL} b={tLb} fade={0.3}><EyeCloseup mode="black" lid={lid} /></Layer>
      {to.map((t, i) => <Sfx key={i} n="sting" t={t} v={0.22} />)}
      <Layer a={tR} b={tRb} fade={0.4}><EyeCloseup mode="black" rings zoom={1 + 0.25 * ramp(g, tR, tRb)} /></Layer>
      <Sfx n="heart" t={tR} v={0.3} />
      <Sfx n="slide" t={tClose} v={0.3} />
      <Sfx n="clunk" t={tClose + 1.3} v={0.3} />
      <Captions quiet={quiet} />
      <Vig /><SceneFade />
    </AbsoluteFill>
  );
};
