import React from 'react';
import type { CeremonyMotif } from '../utils/weddingHelpers';

const LEAF_DATA: Array<[number, number, string]> = [
  [-70, 150, '#5E8058'],
  [-52, 175, '#7A9C70'],
  [-34, 160, '#5E8058'],
  [-16, 140, '#7A9C70'],
  [2, 110, '#5E8058'],
  [-88, 120, '#7A9C70'],
  [-62, 205, '#6E8F63'],
];

function Lily({ cx, cy, r, deg }: { cx: number; cy: number; r: number; deg: number }) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${deg})`}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={`p-${i}`} transform={`rotate(${i * 60})`}>
          <path
            d={`M0 0C${r * 0.26} ${-r * 0.3} ${r * 0.22} ${-r * 0.82} 0 ${-r}C${-r * 0.22} ${-r * 0.82} ${-r * 0.26} ${-r * 0.3} 0 0Z`}
            fill="#FFF8EC"
            stroke="#EADCC5"
            strokeWidth="1"
          />
          <path d={`M0 -2L0 ${-r * 0.7}`} stroke="#EFE2CC" strokeWidth="1.2" />
        </g>
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = ((i * 60 + 30) * Math.PI) / 180;
        const x = Math.sin(a) * r * 0.5;
        const y = -Math.cos(a) * r * 0.5;
        return (
          <React.Fragment key={`s-${i}`}>
            <line x1="0" y1="0" x2={x} y2={y} stroke="#C6A15B" strokeWidth="1" />
            <circle cx={x} cy={y} r="2.2" fill="#B8541E" />
          </React.Fragment>
        );
      })}
    </g>
  );
}

export function MandalaPaths({ animated = true }: { animated?: boolean }) {
  const outerPetals = Array.from({ length: 24 }, (_, i) => (
    <path
      key={`op-${i}`}
      d="M0 -122C14 -140 14 -168 0 -192C-14 -168 -14 -140 0 -122Z"
      transform={`rotate(${(i * 360) / 24})`}
    />
  ));
  const innerPetals = Array.from({ length: 16 }, (_, i) => (
    <path
      key={`ip-${i}`}
      d="M0 -70C12 -86 12 -106 0 -122C-12 -106 -12 -86 0 -70Z"
      transform={`rotate(${(i * 360) / 16})`}
    />
  ));
  const dots = Array.from({ length: 48 }, (_, i) => (
    <circle
      key={`d-${i}`}
      cx="0"
      cy="-196"
      r="1.6"
      fill="#C6A15B"
      stroke="none"
      transform={`rotate(${(i * 360) / 48})`}
    />
  ));

  return (
    <>
      <g className={animated ? 'm1' : undefined} fill="none" stroke="#C6A15B" strokeWidth="0.9">
        <circle r="196" />
        <circle r="122" />
        {outerPetals}
        {dots}
      </g>
      <g className={animated ? 'm2' : undefined} fill="none" stroke="#C6A15B" strokeWidth="0.9">
        <circle r="70" />
        <circle r="40" />
        {innerPetals}
        <circle r="10" fill="#C6A15B" opacity="0.5" />
      </g>
    </>
  );
}

export function LotusBlooming({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`lotus-svg ${className}`.trim()}
      viewBox="0 0 120 76"
      aria-hidden="true"
    >
      <g fill="none" stroke="#C6A15B" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Outer petals */}
        <path
          className="lotus-petal lp-l2"
          d="M60 62 C36 60 16 48 10 26 C26 26 46 38 60 62Z"
          fill="rgba(198,161,91,0.10)"
        />
        <path
          className="lotus-petal lp-r2"
          d="M60 62 C84 60 104 48 110 26 C94 26 74 38 60 62Z"
          fill="rgba(198,161,91,0.10)"
        />
        {/* Mid petals */}
        <path
          className="lotus-petal lp-l1"
          d="M60 62 C40 54 28 36 28 16 C42 22 52 38 60 62Z"
          fill="rgba(198,161,91,0.16)"
        />
        <path
          className="lotus-petal lp-r1"
          d="M60 62 C80 54 92 36 92 16 C78 22 68 38 60 62Z"
          fill="rgba(198,161,91,0.16)"
        />
        {/* Center bud petal */}
        <path
          className="lotus-center"
          d="M60 62 C46 44 46 22 60 8 C74 22 74 44 60 62Z"
          fill="rgba(198,161,91,0.24)"
        />
        {/* Base water-ripple line */}
        <path d="M24 68 Q60 62 96 68" strokeOpacity="0.65" />
      </g>
    </svg>
  );
}

export function TempleBell({ className = '' }: { className?: string }) {
  return (
    <svg className={`bell-svg ${className}`.trim()} viewBox="0 0 44 82" aria-hidden="true">
      <line x1="22" y1="0" x2="22" y2="20" stroke="#C6A15B" strokeWidth="1.4" />
      <circle cx="22" cy="22" r="3" fill="none" stroke="#C6A15B" strokeWidth="1.4" />
      <path
        d="M14 34 C14 27 30 27 30 34 L34 52 C35 56 38 59 40 60 L4 60 C6 59 9 56 10 52 Z"
        fill="rgba(198,161,91,0.18)"
        stroke="#C6A15B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M11 50 H33" stroke="#C6A15B" strokeWidth="1" opacity="0.7" />
      <line x1="22" y1="60" x2="22" y2="66" stroke="#C6A15B" strokeWidth="1.4" />
      <circle cx="22" cy="68" r="2.6" fill="#C6A15B" />
    </svg>
  );
}

export function DiyaLamp({ className = '' }: { className?: string }) {
  return (
    <svg className={`diya-svg ${className}`.trim()} viewBox="0 0 64 64" aria-hidden="true">
      {/* Soft warm halo */}
      <circle className="diya-glow" cx="32" cy="23" r="16" fill="rgba(235,180,75,0.22)" />
      {/* Flickering flame */}
      <g className="diya-flame">
        <path
          d="M32 9 C38 18 39 25 32 31 C25 25 26 18 32 9Z"
          fill="#EBB44B"
          stroke="#FFF8EC"
          strokeWidth="0.6"
          strokeOpacity="0.6"
        />
        <path d="M32 16 C35 21 35 26 32 29 C29 26 29 21 32 16Z" fill="#FFF8EC" opacity="0.85" />
      </g>
      {/* Brass bowl */}
      <path
        d="M12 37 Q32 42 52 37 C48 48 40 52 32 52 C24 52 16 48 12 37Z"
        fill="rgba(198,161,91,0.25)"
        stroke="#C6A15B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M22 52 L19 57 H45 L42 52" fill="none" stroke="#C6A15B" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

export function PeacockFeather({ className = '' }: { className?: string }) {
  return (
    <svg className={`peacock-svg ${className}`.trim()} viewBox="0 0 80 120" aria-hidden="true">
      <g fill="none" stroke="#C6A15B" strokeLinecap="round" strokeLinejoin="round">
        {/* Rachis stem */}
        <path d="M16 112 Q34 74 44 26" strokeWidth="1.5" />
        {/* Feather barbs */}
        <path d="M24 94 Q12 82 14 68" strokeWidth="0.9" opacity="0.7" />
        <path d="M28 84 Q14 70 18 52" strokeWidth="0.9" opacity="0.7" />
        <path d="M32 72 Q18 56 24 38" strokeWidth="0.9" opacity="0.75" />
        <path d="M26 92 Q42 84 48 70" strokeWidth="0.9" opacity="0.7" />
        <path d="M30 80 Q48 70 54 54" strokeWidth="0.9" opacity="0.7" />
        <path d="M35 66 Q56 54 58 36" strokeWidth="0.9" opacity="0.75" />
        {/* Eye of the feather */}
        <ellipse cx="46" cy="28" rx="16" ry="22" transform="rotate(14 46 28)" strokeWidth="1.2" fill="rgba(198,161,91,0.10)" />
        <ellipse cx="46" cy="27" rx="10" ry="14" transform="rotate(14 46 27)" strokeWidth="1.1" fill="rgba(112,29,43,0.16)" />
        <ellipse cx="46" cy="27" rx="4.5" ry="6.5" transform="rotate(14 46 27)" strokeWidth="1" fill="#C6A15B" opacity="0.75" />
      </g>
    </svg>
  );
}

export function CeremonyIcon({ motif }: { motif: CeremonyMotif }) {
  switch (motif) {
    case 'kalash':
      return (
        <svg className="ev-ico" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3C10.5 4.8 10.5 6.8 12 8C13.5 6.8 13.5 4.8 12 3Z" fill="currentColor" opacity="0.35" />
          <path d="M8 9C8 7 16 7 16 9" />
          <path d="M7 11C6 14 7 19 12 20C17 19 18 14 17 11Z" />
          <path d="M8.5 11H15.5" />
          <path d="M9 20H15" />
        </svg>
      );
    case 'mehendi':
      return (
        <svg className="ev-ico" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 4C9 8 8 12 12 16C16 12 15 8 12 4Z" />
          <path d="M12 16C8 14 5 15 4 18C7 20 10 19 12 16Z" />
          <path d="M12 16C16 14 19 15 20 18C17 20 14 19 12 16Z" />
          <circle cx="12" cy="11" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'sangeet':
      return (
        <svg className="ev-ico" viewBox="0 0 24 24" aria-hidden="true">
          <ellipse cx="7" cy="12" rx="3" ry="5" />
          <ellipse cx="17" cy="12" rx="3" ry="5" />
          <path d="M7 7H17M7 17H17" />
          <path d="M10 7L14 17M14 7L10 17" opacity="0.7" />
        </svg>
      );
    case 'haldi':
      return (
        <svg className="ev-ico" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="3" fill="currentColor" opacity="0.3" />
          <path d="M12 3V6M12 18V21M3 12H6M18 12H21M5.6 5.6L7.8 7.8M16.2 16.2L18.4 18.4M18.4 5.6L16.2 7.8M7.8 16.2L5.6 18.4" />
        </svg>
      );
    case 'baraat':
      return (
        <svg className="ev-ico" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 17C5 11 8 7 12 6C16 7 19 11 20 17Z" />
          <path d="M12 3V6M9 17V20M15 17V20" />
          <circle cx="12" cy="11" r="2" />
        </svg>
      );
    case 'varmala':
      return (
        <svg className="ev-ico" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="9.5" cy="12" r="5" />
          <circle cx="14.5" cy="12" r="5" />
        </svg>
      );
    case 'diya':
      return (
        <svg className="ev-ico" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 5C14 8 14 10.5 12 12C10 10.5 10 8 12 5Z" fill="currentColor" opacity="0.35" />
          <path d="M5 14Q12 16 19 14C17.5 18 15 19.5 12 19.5C9 19.5 6.5 18 5 14Z" />
        </svg>
      );
    case 'lotus':
    default:
      return (
        <svg className="ev-ico" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 18C9 14 9 9 12 6C15 9 15 14 12 18Z" />
          <path d="M12 18C7 17 4 13 4 9C7 9 10 12 12 18Z" />
          <path d="M12 18C17 17 20 13 20 9C17 9 14 12 12 18Z" />
        </svg>
      );
  }
}

export function SvgSprites() {
  return (
    <svg width="0" height="0" className="sr" aria-hidden="true" focusable="false">
      <defs>
        <symbol id="mg" viewBox="-18 -18 36 36">
          {Array.from({ length: 14 }, (_, i) => (
            <ellipse
              key={`mo-${i}`}
              cx="0"
              cy="-9.5"
              rx="3.7"
              ry="8.2"
              transform={`rotate(${(i * 360) / 14})`}
              fill="#D08E22"
            />
          ))}
          {Array.from({ length: 10 }, (_, i) => (
            <ellipse
              key={`mi-${i}`}
              cx="0"
              cy="-5.6"
              rx="3"
              ry="5.8"
              transform={`rotate(${i * 36 + 18})`}
              fill="#EBB44B"
            />
          ))}
          <circle r="3.2" fill="#8A4B14" />
        </symbol>

        <symbol id="wf" viewBox="-18 -18 36 36">
          {Array.from({ length: 6 }, (_, i) => (
            <ellipse
              key={`w-${i}`}
              cx="0"
              cy="-8"
              rx="4.4"
              ry="8.4"
              transform={`rotate(${(i * 360) / 6})`}
              fill="#FFF8EC"
              stroke="#EADCC5"
              strokeWidth="0.8"
            />
          ))}
          <circle r="3" fill="#C6A15B" />
        </symbol>

        <symbol id="cluster" viewBox="0 0 240 240">
          {LEAF_DATA.map(([deg, len, fill], idx) => (
            <path
              key={`lf-${idx}`}
              d={`M0 0C9 ${-len * 0.3} 9 ${-len * 0.72} 0 ${-len}C-9 ${-len * 0.72} -9 ${-len * 0.3} 0 0Z`}
              transform={`translate(52 232) rotate(${deg})`}
              fill={fill}
            />
          ))}
          <Lily cx={86} cy={168} r={64} deg={18} />
          <Lily cx={150} cy={205} r={54} deg={-22} />
          <Lily cx={58} cy={118} r={46} deg={-38} />
          <use href="#mg" x="104" y="206" width="34" height="34" />
          <use href="#mg" x="40" y="176" width="26" height="26" />
          <use href="#wf" x="170" y="152" width="22" height="22" />
        </symbol>

        <symbol id="mandalaSym" viewBox="-200 -200 400 400">
          <MandalaPaths animated={false} />
        </symbol>

        {/* Subtle royal Rajasthani Jharokha cusped arch overlay */}
        <symbol id="jharokhaArch" viewBox="0 0 200 100">
          <path
            d="M6 98 L6 72 Q18 68 20 52 Q36 52 44 34 Q66 34 78 16 Q92 16 100 4 Q108 16 122 16 Q134 34 156 34 Q164 52 180 52 Q182 68 194 72 L194 98"
            fill="none"
            stroke="#C6A15B"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="100" cy="18" r="2.6" fill="#C6A15B" opacity="0.7" />
        </symbol>
      </defs>
    </svg>
  );
}
