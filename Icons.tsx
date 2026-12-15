import React from 'react';
const O = '#222222';
export type IconName = 'eye' | 'clock' | 'phone' | 'coin' | 'q' | 'warn' | 'check' | 'cross' | 'bottle' | 'calendar' | 'book' | 'drawer';

export const Icon: React.FC<{n: IconName; size?: number; c?: string}> = ({n, size = 120, c = '#222'}) => {
  const sp = {stroke: O, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  let body: React.ReactNode = null;
  switch (n) {
    case 'eye':
      body = <><path d="M5 50 Q50 5 95 50 Q50 95 5 50Z" fill="#fff" {...sp} /><circle cx="50" cy="50" r="21" fill={c} {...sp} /><circle cx="43" cy="43" r="6" fill="#fff" /></>;
      break;
    case 'clock':
      body = <><circle cx="50" cy="50" r="42" fill="#fff" {...sp} /><path d="M50 22V50L68 60" fill="none" {...sp} strokeWidth={6} /><circle cx="50" cy="50" r="4" fill={O} /></>;
      break;
    case 'phone':
      body = <><rect x="28" y="6" width="44" height="88" rx="10" fill="#333" {...sp} /><rect x="33" y="16" width="34" height="60" rx="3" fill="#9fd4ff" /><circle cx="50" cy="85" r="4" fill="#fff" /></>;
      break;
    case 'coin':
      body = <><circle cx="50" cy="50" r="42" fill="#ffc933" {...sp} /><circle cx="50" cy="50" r="30" fill="none" stroke="#c78d00" strokeWidth={4} /><text x="50" y="64" textAnchor="middle" fontSize="40" fontWeight="800" fill="#7a5200">৳</text></>;
      break;
    case 'q':
      body = <><circle cx="50" cy="50" r="42" fill="#8e7cff" {...sp} /><text x="50" y="72" textAnchor="middle" fontSize="66" fontWeight="800" fill="#fff">?</text></>;
      break;
    case 'warn':
      body = <><path d="M50 8 L94 88 H6Z" fill="#ffcf33" {...sp} /><rect x="46" y="36" width="8" height="30" rx="3" fill={O} /><circle cx="50" cy="77" r="5" fill={O} /></>;
      break;
    case 'check':
      body = <><circle cx="50" cy="50" r="42" fill="#2fb26a" {...sp} /><path d="M28 52 L44 68 L72 34" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></>;
      break;
    case 'cross':
      body = <><circle cx="50" cy="50" r="42" fill="#e04545" {...sp} /><path d="M32 32 L68 68 M68 32 L32 68" stroke="#fff" strokeWidth={9} strokeLinecap="round" /></>;
      break;
    case 'bottle':
      body = <><rect x="34" y="40" width="32" height="52" rx="8" fill="#bfe6ff" {...sp} /><rect x="40" y="22" width="20" height="18" fill="#fff" {...sp} /><rect x="38" y="8" width="24" height="14" rx="4" fill="#2a6fd6" {...sp} /><rect x="40" y="56" width="20" height="20" fill="#fff" /></>;
      break;
    case 'calendar':
      body = <><rect x="10" y="16" width="80" height="74" rx="8" fill="#fff" {...sp} /><rect x="10" y="16" width="80" height="22" rx="8" fill="#e04545" {...sp} /><path d="M26 52H74M26 68H74" stroke="#999" strokeWidth={4} /></>;
      break;
    case 'book':
      body = <><path d="M8 20 Q30 10 50 22 Q70 10 92 20 V84 Q70 74 50 86 Q30 74 8 84Z" fill="#f6ecd0" {...sp} /><path d="M50 22V86" stroke={O} strokeWidth={4} /><path d="M18 36H42M18 50H42M58 36H82M58 50H82" stroke="#a99" strokeWidth={3} /></>;
      break;
    case 'drawer':
      body = <><rect x="10" y="14" width="80" height="72" rx="6" fill="#9fb0b6" {...sp} /><rect x="38" y="62" width="24" height="8" rx="3" fill="#555" /><text x="50" y="50" textAnchor="middle" fontSize="30" fontWeight="800" fill={O}>৭</text></>;
      break;
  }
  return <svg width={size} height={size} viewBox="0 0 100 100" style={{overflow: 'visible'}}>{body}</svg>;
};
