import React, {FC} from 'react';
import {useCurrentFrame} from 'remotion';
const O = '#222222';

export type BgKind = 'morgue' | 'exterior' | 'day' | 'room' | 'street';
export type BgProps = {
  kind: BgKind; dark?: number; open7?: number; mist?: boolean; handle7?: number; comp?: boolean;
  shakeDrawers?: boolean; bench?: boolean; warm?: number;
};
const stars = Array.from({length: 40}, (_, i) => ({x: (i * 277) % 1080, y: (i * 131) % 560, r: 1.5 + (i % 3)}));

const Drawers: FC<{open7: number; handle7: number; shake: boolean}> = ({open7, handle7, shake}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={40} y={170} width={1000} height={650} rx={20} fill="#5b7077" stroke={O} strokeWidth={5} />
      {Array.from({length: 8}, (_, i) => {
        const c = i % 4, r = Math.floor(i / 4), n = i + 1;
        const x = 70 + c * 245, y = 205 + r * 305;
        const j = shake && n !== 7 ? Math.sin(f * 2.1 + i) * 5 : 0;
        const is7 = n === 7;
        return (
          <g key={i} transform={`translate(${j} 0)`}>
            <rect x={x} y={y} width={225} height={275} rx={12} fill={is7 && open7 > 0.5 ? '#0b1214' : '#a9bbc1'} stroke={O} strokeWidth={5} />
            {is7 && open7 > 0.5 ? <rect x={x + 18} y={y + 18} width={189} height={239} rx={8} fill="#142226" /> : <rect x={x + 18} y={y + 18} width={189} height={239} rx={8} fill="#c4d3d8" opacity={0.6} />}
            <g transform={is7 ? `rotate(${handle7 * 38} ${x + 112} ${y + 190})` : undefined}>
              <rect x={x + 72} y={y + 178} width={80} height={16} rx={7} fill="#4a5256" stroke={O} strokeWidth={3} />
            </g>
            <circle cx={x + 40} cy={y + 44} r={24} fill={is7 ? '#e04545' : '#f4f4f0'} stroke={O} strokeWidth={4} />
            <text x={x + 40} y={y + 55} textAnchor="middle" fontSize={32} fontWeight={800} fill={is7 ? '#fff' : O}>{String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[+d])}</text>
          </g>
        );
      })}
    </g>
  );
};

export const Bg: FC<BgProps> = ({kind, dark = 0, open7 = 0, mist, handle7 = 0, comp = true, shakeDrawers, bench, warm = 0}) => {
  const f = useCurrentFrame();
  const shell = (c1: string, c2: string, floorY: number, floor: string) => (
    <>
      <defs><linearGradient id={`g${kind}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></linearGradient></defs>
      <rect x={-40} y={-40} width={1160} height={floorY + 40} fill={`url(#g${kind})`} />
      <rect x={-40} y={floorY} width={1160} height={2000 - floorY} fill={floor} />
      <rect x={-40} y={floorY - 14} width={1160} height={18} fill="#000" opacity={0.25} />
    </>
  );
  let body: React.ReactNode = null;
  if (kind === 'morgue') {
    body = (
      <>
        {shell('#1b4045', '#0f272b', 1480, '#1d3034')}
        <path d={Array.from({length: 5}, (_, i) => `M-40 ${1560 + i * 95} H1120`).join(' ') + ' M540 1480 V1920 M200 1480 L-100 1920 M880 1480 L1180 1920'} stroke="#000" opacity={0.25} strokeWidth={4} />
        <rect x={250} y={55} width={580} height={34} rx={12} fill="#f4fffb" stroke={O} strokeWidth={4} opacity={0.95} />
        <path d="M250 90 L130 380 H950 L830 90Z" fill="#dffcf2" opacity={0.07} />
        <Drawers open7={open7} handle7={handle7} shake={!!shakeDrawers} />
        {open7 > 0.2 && mist ? Array.from({length: 4}, (_, i) => <ellipse key={i} cx={560 + Math.sin(f / 20 + i) * 40 + i * 10} cy={560 + ((f * 2 + i * 60) % 260)} rx={110 + i * 20} ry={34} fill="#dff6ff" opacity={0.18} />) : null}
        {/* compressor */}
        <g transform={`translate(${comp ? Math.sin(f * 1.7) * 1.5 : 0} 0)`}>
          <rect x={790} y={1230} width={250} height={250} rx={14} fill="#53626a" stroke={O} strokeWidth={5} />
          <circle cx={915} cy={1345} r={62} fill="#2d383d" stroke={O} strokeWidth={5} />
          <g transform={`rotate(${comp ? f * 14 : 0} 915 1345)`}><path d="M915 1290 V1400 M860 1345 H970" stroke="#aeb9be" strokeWidth={10} strokeLinecap="round" /></g>
          <circle cx={1005} cy={1255} r={9} fill={comp ? '#42e07a' : '#e04545'} stroke={O} strokeWidth={3} />
        </g>
        {bench ? (
          <g>
            <rect x={40} y={1390} width={430} height={36} rx={8} fill="#7b5a3a" stroke={O} strokeWidth={5} />
            <rect x={70} y={1426} width={30} height={104} fill="#5e4329" stroke={O} strokeWidth={4} />
            <rect x={410} y={1426} width={30} height={104} fill="#5e4329" stroke={O} strokeWidth={4} />
          </g>
        ) : null}
      </>
    );
  } else if (kind === 'exterior') {
    body = (
      <>
        {shell('#0b1530', '#27406e', 1480, '#1c2230')}
        {stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={0.5 + 0.4 * Math.sin(f / 15 + i)} />)}
        <circle cx={860} cy={260} r={140} fill="#fff6c8" opacity={0.18} />
        <circle cx={860} cy={260} r={80} fill="#fff6c8" stroke={O} strokeWidth={4} />
        <rect x={80} y={760} width={920} height={720} fill="#6d7a83" stroke={O} strokeWidth={5} />
        <rect x={80} y={730} width={920} height={40} fill="#4b565d" stroke={O} strokeWidth={5} />
        {Array.from({length: 6}, (_, i) => <rect key={i} x={140 + (i % 3) * 270} y={830 + Math.floor(i / 3) * 190} width={140} height={110} fill={i === 4 ? '#ffe9a0' : '#1b2a3a'} stroke={O} strokeWidth={4} />)}
        <rect x={380} y={1240} width={320} height={240} fill="#31434b" stroke={O} strokeWidth={5} />
        <rect x={300} y={1100} width={480} height={90} rx={10} fill="#f5f5f0" stroke={O} strokeWidth={5} />
        <text x={540} y={1162} textAnchor="middle" fontSize={50} fontWeight={800} fill="#b3262e">মর্গ</text>
        <text x={540} y={1030} textAnchor="middle" fontSize={36} fontWeight={700} fill="#fff">উপজেলা স্বাস্থ্য কমপ্লেক্স</text>
        <rect x={34} y={900} width={14} height={580} fill="#444" stroke={O} strokeWidth={3} />
        <circle cx={41} cy={890} r={34} fill="#ffe9a0" opacity={0.5 + 0.1 * Math.sin(f / 3)} />
      </>
    );
  } else if (kind === 'day') {
    body = (
      <>
        {shell('#dbeae6', '#b9d2cc', 1480, '#cdb98f')}
        <rect x={100} y={300} width={360} height={520} fill="#bfe6ff" stroke={O} strokeWidth={6} />
        <path d="M280 300 V820 M100 560 H460" stroke={O} strokeWidth={6} />
        <path d="M100 820 L460 820 L760 1480 L260 1480Z" fill="#ffe9a0" opacity={0.25} />
        <rect x={640} y={520} width={300} height={960} fill="#8fa5a3" stroke={O} strokeWidth={6} />
        <rect x={680} y={580} width={220} height={120} fill="#fff" stroke={O} strokeWidth={4} />
        <text x={790} y={655} textAnchor="middle" fontSize={44} fontWeight={800} fill="#b3262e">মর্গ</text>
        <path d="M-40 1480 H1120" stroke="#8d7a4f" strokeWidth={6} />
      </>
    );
  } else if (kind === 'room') {
    body = (
      <>
        {shell('#4a3b30', '#352a22', 1480, '#2c231d')}
        <rect x={40} y={420} width={300} height={300} fill="#101820" stroke={O} strokeWidth={6} />
        <path d="M190 420 V720 M40 570 H340" stroke={O} strokeWidth={5} />
        <circle cx={250} cy={520} r={26} fill="#fff6c8" opacity={0.6} />
        <rect x={360} y={1200} width={500} height={110} fill="#6a5a4a" stroke={O} strokeWidth={5} />
        <rect x={700} y={300} width={340} height={1180} fill="#6b4f35" stroke={O} strokeWidth={6} />
        <rect x={720} y={330} width={300} height={560} fill="#2a1f17" stroke={O} strokeWidth={4} />
        {Array.from({length: 18}, (_, i) => {
          const c = i % 6, r = Math.floor(i / 6);
          return (
            <g key={i}>
              <rect x={732 + c * 48} y={400 + r * 160 - 40} width={34} height={60} rx={6} fill="#bfe6ff" stroke={O} strokeWidth={2.5} />
              <rect x={738 + c * 48} y={380 + r * 160 - 40} width={22} height={18} fill="#2a6fd6" stroke={O} strokeWidth={2} />
              <rect x={737 + c * 48} y={420 + r * 160 - 40} width={24} height={18} fill="#fff" />
            </g>
          );
        })}
        <rect x={720} y={900} width={300} height={560} fill="#7b5a3a" stroke={O} strokeWidth={4} />
        <circle cx={150} cy={1100} r={170} fill="#ffcf7a" opacity={0.1} />
      </>
    );
  } else {
    body = (
      <>
        {shell('#0a0f22', '#1a2442', 1380, '#262a33')}
        {stars.slice(0, 20).map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={0.5} />)}
        <rect x={20} y={800} width={360} height={580} fill="#4c3a45" stroke={O} strokeWidth={5} />
        <path d="M20 800 L380 800 L400 880 H0Z" fill="#d9534f" stroke={O} strokeWidth={4} />
        <rect x={60} y={940} width={280} height={140} fill="#ffe9a0" opacity={0.85} stroke={O} strokeWidth={4} />
        <text x={200} y={1030} textAnchor="middle" fontSize={50} fontWeight={800} fill="#6b3b00">চা</text>
        <rect x={700} y={880} width={360} height={500} fill="#3a4a5e" stroke={O} strokeWidth={5} />
        <rect x={750} y={940} width={120} height={160} fill="#ffe9a0" opacity={0.6} stroke={O} strokeWidth={4} />
        <rect x={500} y={560} width={14} height={820} fill="#555" stroke={O} strokeWidth={3} />
        <circle cx={507} cy={550} r={60} fill="#ffe9a0" opacity={0.35} />
        <circle cx={507} cy={550} r={22} fill="#fff6c8" />
        <path d="M0 1560 H1080 M0 1700 H1080" stroke="#fff" opacity={0.18} strokeWidth={6} strokeDasharray="60 50" />
      </>
    );
  }
  return (
    <g>
      {body}
      {warm > 0 ? <rect x={-40} y={-40} width={1160} height={2000} fill="#ffb25a" opacity={warm} /> : null}
      {dark > 0 ? <rect x={-40} y={-40} width={1160} height={2000} fill="#000" opacity={dark} /> : null}
    </g>
  );
};
