// Hand-drawn SVG illustrations: no stock photos needed.
import { INDIA_PATH, INDIA_VIEWBOX } from "@/lib/india-map";

const INK = "#0b1f3a";
const GREEN = "#1e8e3e";

/* ── side-view cars (face right). Natural size 284 × 112 ── */
export function Sedan({ x = 0, y = 0, w = 284, color = "#ffffff", glass = "#1f2f4a", shade = "#dfe5ee" }) {
  const s = w / 284;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M6 86 L6 60 Q9 46 30 43 L80 10 Q92 2 112 2 L200 2 Q222 2 236 14 L266 42 Q284 46 284 64 L284 86 Z" fill={color} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M6 70 H284 V86 H6 Z" fill={shade} opacity=".7" />
      <path d="M90 14 L112 9 H156 V41 H56 Z" fill={glass} />
      <path d="M166 9 H198 Q212 9 222 19 L242 41 H166 Z" fill={glass} />
      <path d="M100 13 L124 11 L96 38 L74 38 Z" fill="#fff" opacity=".18" />
      <path d="M161 9 V78" stroke={INK} strokeWidth="1.6" opacity=".35" />
      <path d="M118 52 h14 M186 52 h14" stroke={INK} strokeWidth="3" strokeLinecap="round" opacity=".5" />
      <rect x="264" y="52" width="16" height="9" rx="3" fill="#ffd64a" />
      <rect x="8" y="52" width="10" height="9" rx="2" fill="#e5484d" />
      {[62, 228].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="88" r="23" fill="#141a2a" />
          <circle cx={cx} cy="88" r="12" fill="#c9d2e3" />
          <circle cx={cx} cy="88" r="4" fill="#141a2a" />
        </g>
      ))}
    </g>
  );
}

export function Suv({ x = 0, y = 0, w = 284, color = "#2b3447", glass = "#16213a", shade = "#1c2333" }) {
  const s = w / 284;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M6 86 L6 50 Q8 38 24 36 L62 4 Q68 -2 82 -2 L222 -2 Q238 -2 246 8 L264 36 Q284 40 284 58 L284 86 Z" fill={color} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M6 70 H284 V86 H6 Z" fill={shade} opacity=".45" />
      <path d="M70 8 L84 4 H150 V36 H36 Z" fill={glass} />
      <path d="M160 4 H220 Q230 4 236 12 L252 36 H160 Z" fill={glass} />
      <path d="M80 8 L104 6 L74 34 L52 34 Z" fill="#fff" opacity=".15" />
      <path d="M155 4 V78" stroke="#000" strokeWidth="1.6" opacity=".35" />
      <path d="M64 -6 H230" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <rect x="266" y="48" width="14" height="10" rx="3" fill="#ffd64a" />
      <rect x="8" y="46" width="10" height="12" rx="2" fill="#e5484d" />
      {[64, 226].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="88" r="25" fill="#141a2a" />
          <circle cx={cx} cy="88" r="13" fill="#c9d2e3" />
          <circle cx={cx} cy="88" r="4.5" fill="#141a2a" />
        </g>
      ))}
    </g>
  );
}

/* ── brand mark: cloud with a moving truck ── */
export function LogoMark({ light = false, className = "" }) {
  const line = light ? "#ffffff" : INK;
  return (
    <svg className={className} viewBox="0 0 128 76" aria-hidden="true">
      <path d="M30 70 H100 A24 24 0 0 0 104 22 A30 30 0 0 0 48 18 A22 22 0 0 0 30 70 Z" fill="none" stroke={line} strokeWidth="5" strokeLinejoin="round" />
      <g stroke={GREEN} strokeWidth="4" strokeLinecap="round">
        <path d="M14 38 H34" /><path d="M8 47 H32" /><path d="M18 56 H34" />
      </g>
      <rect x="40" y="32" width="38" height="26" rx="3" fill={GREEN} />
      <path d="M78 38 H90 L99 48 V58 H78 Z" fill={GREEN} />
      <path d="M82 41 H89 L94 47 H82 Z" fill={light ? "#0b1c36" : "#fff"} />
      <circle cx="52" cy="61" r="5.5" fill={line} stroke={light ? "#0b1c36" : "#fff"} strokeWidth="2.5" />
      <circle cx="88" cy="61" r="5.5" fill={line} stroke={light ? "#0b1c36" : "#fff"} strokeWidth="2.5" />
    </svg>
  );
}

/* ── hero: double-deck car carrier ── */
export function CarrierTruck({ className = "" }) {
  const frame = "#e0601f";
  const frameD = "#b9480f";
  return (
    <svg className={className} viewBox="0 0 1000 470" role="img" aria-label="Cloud Movers car carrier truck loaded with six cars">
      <ellipse cx="500" cy="440" rx="480" ry="16" fill={INK} opacity=".18" />
      {/* trailer frame */}
      <rect x="30" y="96" width="720" height="9" rx="3" fill={frame} />
      {[34, 270, 506, 740].map((px) => <rect key={px} x={px} y="96" width="10" height="250" fill={frame} />)}
      <path d="M44 105 L270 205 M280 105 L506 205 M516 105 L740 205" stroke={frameD} strokeWidth="4" opacity=".6" />
      <rect x="30" y="204" width="730" height="13" rx="3" fill={frame} />
      <rect x="30" y="334" width="730" height="14" rx="3" fill={frame} />
      <rect x="22" y="348" width="760" height="20" rx="4" fill="#1b2333" />
      {/* top deck */}
      <Sedan x={50} y={133} w={205} color="#ffffff" />
      <Suv x={282} y={131} w={205} color="#3a4459" />
      <Sedan x={520} y={133} w={205} color="#c8ced8" shade="#aab3c1" />
      {/* bottom deck */}
      <Suv x={50} y={259} w={205} color="#ffffff" shade="#dfe5ee" glass="#1f2f4a" />
      <Sedan x={284} y={262} w={205} color="#b3262c" shade="#8f1d22" />
      <Sedan x={520} y={262} w={205} color="#ffffff" />
      {/* cab */}
      <path d="M770 380 V150 Q770 120 800 118 L905 112 Q938 110 950 140 L968 240 Q972 260 972 290 V380 Z" fill="#ffffff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M884 130 L930 128 Q942 128 946 146 L960 226 H884 Z" fill="#1f2f4a" />
      <path d="M896 138 L922 136 L900 196 Z" fill="#fff" opacity=".16" />
      <rect x="790" y="132" width="80" height="92" rx="8" fill="#1f2f4a" />
      <path d="M770 300 H972 V330 H770 Z" fill={GREEN} />
      <path d="M770 330 H972 V344 H770 Z" fill="#146c2e" />
      <g transform="translate(788 240)">
        <rect width="92" height="50" rx="8" fill="#fff" stroke="#dfe5ee" strokeWidth="2" />
        <g transform="translate(6 9) scale(.36)"><LogoInner /></g>
        <text x="58" y="24" textAnchor="middle" fontFamily="var(--f-display), sans-serif" fontWeight="800" fontSize="13" fill={INK}>Cloud</text>
        <text x="58" y="39" textAnchor="middle" fontFamily="var(--f-display), sans-serif" fontWeight="800" fontSize="13" fill={GREEN}>Movers</text>
      </g>
      <rect x="958" y="250" width="16" height="12" rx="3" fill="#fff6c9" stroke={INK} strokeWidth="2" />
      <rect x="760" y="364" width="220" height="22" rx="6" fill="#2b3550" />
      <rect x="752" y="150" width="8" height="44" rx="3" fill="#1b2333" />
      {/* wheels */}
      {[120, 200, 560, 640, 820, 920].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="392" r="34" fill="#141a2a" />
          <circle cx={cx} cy="392" r="17" fill="#c9d2e3" />
          <circle cx={cx} cy="392" r="6" fill="#141a2a" />
        </g>
      ))}
    </svg>
  );
}

function LogoInner() {
  return (
    <>
      <path d="M30 70 H100 A24 24 0 0 0 104 22 A30 30 0 0 0 48 18 A22 22 0 0 0 30 70 Z" fill="none" stroke={INK} strokeWidth="6" />
      <rect x="40" y="32" width="38" height="26" rx="3" fill={GREEN} />
      <path d="M78 38 H90 L99 48 V58 H78 Z" fill={GREEN} />
      <circle cx="52" cy="61" r="6" fill={INK} />
      <circle cx="88" cy="61" r="6" fill={INK} />
    </>
  );
}

/* ── service-card illustrations ── */
export function ArtSedan() {
  return (
    <svg viewBox="0 0 300 130" aria-hidden="true">
      <ellipse cx="150" cy="118" rx="130" ry="8" fill={INK} opacity=".12" />
      <Sedan x={8} y={6} w={284} />
    </svg>
  );
}

export function ArtEnclosed() {
  return (
    <svg viewBox="0 0 300 130" aria-hidden="true">
      <ellipse cx="150" cy="120" rx="135" ry="7" fill={INK} opacity=".12" />
      <rect x="10" y="12" width="196" height="88" rx="6" fill={GREEN} stroke={INK} strokeWidth="2.5" />
      <rect x="10" y="12" width="196" height="16" rx="6" fill="#146c2e" />
      <g transform="translate(46 44) scale(.44)"><Sedan color="#ffffff" /></g>
      <path d="M206 40 H252 L286 74 V104 H206 Z" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M216 48 H248 L272 72 H216 Z" fill="#1f2f4a" />
      <rect x="4" y="100" width="290" height="10" rx="3" fill="#1b2333" />
      {[54, 104, 250].map((cx) => (
        <g key={cx}><circle cx={cx} cy="110" r="14" fill="#141a2a" /><circle cx={cx} cy="110" r="6" fill="#c9d2e3" /></g>
      ))}
    </svg>
  );
}

export function ArtHouse() {
  return (
    <svg viewBox="0 0 300 130" aria-hidden="true">
      <rect x="0" y="108" width="300" height="22" rx="6" fill="#8cc56b" />
      <circle cx="26" cy="86" r="20" fill="#3f9a4b" /><circle cx="274" cy="88" r="18" fill="#3f9a4b" />
      <path d="M50 60 L150 8 L250 60 Z" fill="#6b4a3a" />
      <rect x="62" y="56" width="176" height="54" fill="#f3ede4" stroke={INK} strokeWidth="2" />
      <path d="M44 62 L150 6 L256 62" fill="none" stroke="#4e3428" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
      <rect x="92" y="70" width="70" height="40" fill="#9b6b4f" />
      {[78, 86, 94, 102].map((yy) => <path key={yy} d={`M92 ${yy} H162`} stroke="#7a523b" strokeWidth="2" />)}
      <rect x="180" y="68" width="40" height="28" fill="#cfe2f5" stroke={INK} strokeWidth="2" />
      <path d="M200 68 V96 M180 82 H220" stroke={INK} strokeWidth="1.5" />
      <path d="M120 110 L104 130 H174 L162 110 Z" fill="#d9d4cb" />
    </svg>
  );
}

export function ArtIndia({ className = "" }) {
  return (
    <svg className={className} viewBox={INDIA_VIEWBOX} aria-hidden="true">
      <path d={INDIA_PATH} fill={GREEN} stroke={GREEN} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export const SERVICE_ART = { sedan: ArtSedan, carrier: ArtEnclosed, house: ArtHouse, india: () => <ArtIndia className="art-india" /> };

/* ── CTA band: two cars ── */
export function ArtCtaCars({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 560 150" aria-hidden="true">
      <ellipse cx="280" cy="138" rx="270" ry="10" fill="#000" opacity=".22" />
      <Suv x={270} y={26} w={280} color="#2b3447" />
      <Sedan x={8} y={30} w={280} />
    </svg>
  );
}
