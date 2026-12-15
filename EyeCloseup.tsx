import React, {FC} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
const O = '#222222';

/** Full-screen face close-up of two eyes.  lid: 0 open .. 1 closed */
export const EyeCloseup: FC<{skin?: string; mode?: 'black' | 'normal' | 'red'; look?: number; lid?: number; zoom?: number; fingers?: number; rings?: boolean; tear?: boolean; mustache?: boolean}> = ({skin = '#cfd3c6', mode = 'black', look = 0, lid = 0, zoom = 1, fingers = 0, rings = false, tear = false, mustache = false}) => {
  const f = useCurrentFrame();
  const eyes = [300, 780];
  const cy = 900, rx = 200, ry = 135;
  const dark = skin;
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, ${skin} 40%, #000 130%)`}}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, transform: `scale(${zoom})`, transformOrigin: '540px 900px'}}>
        <defs>
          {eyes.map((cx, i) => <clipPath key={i} id={`ec${i}`}><ellipse cx={cx + look * 26} cy={cy} rx={rx} ry={ry} /></clipPath>)}
        </defs>
        <path d="M540 880 Q520 1060 470 1130 Q540 1170 610 1130 Q560 1060 540 880Z" fill="#000" opacity={0.08} />
        {eyes.map((cx, i) => {
          const ex = cx + look * 26;
          const lidY = cy - ry + lid * 2 * ry;
          return (
            <g key={i}>
              <line x1={ex - 190} y1={cy - 210 + (i ? 14 : -14) * (mode === 'red' ? 0 : 1)} x2={ex + 190} y2={cy - 230 + (i ? -14 : 14)} stroke="#1b1b1b" strokeWidth={26} strokeLinecap="round" opacity={0.9} />
              <ellipse cx={ex} cy={cy} rx={rx + 10} ry={ry + 10} fill={dark} stroke={O} strokeWidth={9} />
              <g clipPath={`url(#ec${i})`}>
                {mode === 'black' ? (
                  <>
                    <rect x={ex - rx - 10} y={cy - ry - 10} width={2 * rx + 20} height={2 * ry + 20} fill="#030303" />
                    <ellipse cx={ex - 60} cy={cy - 40} rx={44} ry={26} fill="#fff" opacity={0.85} />
                    <circle cx={ex + 70} cy={cy + 50} r={14} fill="#cfe9ff" opacity={0.7} />
                    <ellipse cx={ex} cy={cy + ry - 14} rx={rx - 30} ry={16} fill="#6fa8ff" opacity={0.22} />
                  </>
                ) : null}
                {mode === 'normal' ? (
                  <>
                    <rect x={ex - rx - 10} y={cy - ry - 10} width={2 * rx + 20} height={2 * ry + 20} fill="#f4f1ea" />
                    <circle cx={ex + look * 20} cy={cy} r={78} fill="#5a3a1c" stroke={O} strokeWidth={6} />
                    <circle cx={ex + look * 20} cy={cy} r={34} fill="#0a0a0a" />
                    <circle cx={ex + look * 20 - 24} cy={cy - 26} r={14} fill="#fff" />
                  </>
                ) : null}
                {mode === 'red' ? (
                  <>
                    <rect x={ex - rx - 10} y={cy - ry - 10} width={2 * rx + 20} height={2 * ry + 20} fill="#7b2d2d" />
                    <path d={`M${ex - 120} ${cy - 20} l50 40 M${ex + 20} ${cy - 50} l70 60 M${ex - 40} ${cy + 40} l30 50 M${ex + 100} ${cy + 20} l40 40 M${ex - 150} ${cy + 60} l60 20`} stroke="#3d0f0f" strokeWidth={7} />
                    <circle cx={ex} cy={cy} r={52} fill="#201010" />
                  </>
                ) : null}
                <rect x={ex - rx - 20} y={cy - ry - 20} width={2 * rx + 40} height={lidY - (cy - ry - 20)} fill={skin} />
                <line x1={ex - rx - 20} y1={lidY} x2={ex + rx + 20} y2={lidY} stroke={O} strokeWidth={8} />
              </g>
              {tear ? <ellipse cx={ex + (i ? 120 : -120)} cy={cy + ry + 30 + ((f % 40) / 40) * 120} rx={14} ry={24} fill="#8fd3ff" stroke={O} strokeWidth={3} /> : null}
            </g>
          );
        })}
        {mustache ? <path d="M330 1330 Q440 1260 540 1310 Q640 1260 750 1330 Q640 1370 540 1340 Q440 1370 330 1330Z" fill="#1b1b1b" /> : null}
        {rings ? [0, 1, 2].map((k) => {
          const r = ((f / 40 + k / 3) % 1);
          return <circle key={k} cx={540} cy={cy} r={120 + r * 700} fill="none" stroke="#ff4d5a" strokeWidth={6} opacity={(1 - r) * 0.6} />;
        }) : null}
        {fingers > 0 ? eyes.map((cx, i) => (
          <g key={i} transform={`translate(${cx + (i ? -30 : 30)} ${-300 + fingers * (cy - ry - 40 + 300)})`}>
            <line x1={0} y1={0} x2={0} y2={-600} stroke={O} strokeWidth={96} strokeLinecap="round" />
            <line x1={0} y1={0} x2={0} y2={-600} stroke="#c9dcea" strokeWidth={84} strokeLinecap="round" />
          </g>
        )) : null}
      </svg>
    </AbsoluteFill>
  );
};
