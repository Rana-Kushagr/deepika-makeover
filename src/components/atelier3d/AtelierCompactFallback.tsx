import type { FinishMood } from '../../data/makeupCatalog';

interface AtelierCompactFallbackProps {
  readonly mood: FinishMood;
  readonly reasonLabel?: string;
}

export function AtelierCompactFallback({ mood, reasonLabel }: AtelierCompactFallbackProps) {
  const [c1, c2, c3, c4] = mood.panColors;

  return (
    <div className="atelier-fallback" role="img" aria-label={`Deepika Makeover ${mood.name} sculpted compact palette illustration`}>
      <svg
        viewBox="0 0 520 540"
        width="520"
        height="540"
        className="atelier-fallback-svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="travertineBase" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f4f0ea" />
            <stop offset="100%" stopColor="#e2d7c7" />
          </linearGradient>
          <linearGradient id="brassBevel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={mood.metalTint} />
            <stop offset="50%" stopColor="#e5d1ab" />
            <stop offset="100%" stopColor="#7a623c" />
          </linearGradient>
          <linearGradient id="mirrorSurface" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3a312d" />
            <stop offset="45%" stopColor="#5a4b43" />
            <stop offset="100%" stopColor="#2a2421" />
          </linearGradient>
          <linearGradient id="lipstickShade" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={mood.lipstickColor} />
            <stop offset="100%" stopColor="#2a1614" />
          </linearGradient>
        </defs>

        {/* Studio backdrop */}
        <rect width="520" height="540" fill="#efe9df" />

        {/* Travertine plinth */}
        <ellipse cx="265" cy="436" rx="196" ry="38" fill="#d3c4b0" opacity="0.5" />
        <rect x="74" y="378" width="372" height="58" rx="10" fill="url(#travertineBase)" stroke="#c5b7a5" strokeWidth="1.5" />

        {/* Open mirror compact lid */}
        <path
          d="M126 112 L344 96 L362 248 L142 264 Z"
          fill="url(#brassBevel)"
          stroke="#6f5835"
          strokeWidth="2"
        />
        <path
          d="M142 126 L330 112 L345 236 L156 250 Z"
          fill="url(#mirrorSurface)"
        />
        <path
          d="M162 140 L216 136 L176 238 L158 240 Z"
          fill="#fbf9f5"
          opacity="0.12"
        />

        {/* Compact lower palette tray */}
        <path
          d="M142 264 L362 248 L394 374 L126 392 Z"
          fill="url(#brassBevel)"
          stroke="#6f5835"
          strokeWidth="2"
        />
        <path
          d="M156 276 L350 262 L376 362 L144 378 Z"
          fill="#2a2421"
        />

        {/* Four sculpted pigment wells */}
        <circle cx="206" cy="306" r="28" fill={c1} stroke={mood.metalTint} strokeWidth="2" />
        <circle cx="288" cy="298" r="28" fill={c2} stroke={mood.metalTint} strokeWidth="2" />
        <circle cx="222" cy="346" r="24" fill={c3} stroke={mood.metalTint} strokeWidth="2" />
        <circle cx="308" cy="340" r="24" fill={c4} stroke={mood.metalTint} strokeWidth="2" />

        {/* Highlight sheen on pigment domes */}
        <ellipse cx="198" cy="298" rx="9" ry="5" fill="#fbf9f5" opacity="0.24" />
        <ellipse cx="280" cy="290" rx="9" ry="5" fill="#fbf9f5" opacity="0.22" />
        <ellipse cx="215" cy="339" rx="8" ry="4" fill="#fbf9f5" opacity="0.28" />

        {/* Frosted glass serum bottle */}
        <rect x="374" y="242" width="54" height="128" rx="10" fill="#f7f3ec" stroke="#c8baa7" strokeWidth="1.5" />
        <rect x="382" y="274" width="38" height="82" rx="6" fill="#e5c89e" opacity="0.45" />
        <rect x="387" y="218" width="28" height="26" rx="4" fill="url(#brassBevel)" />
        <rect x="394" y="196" width="14" height="24" rx="5" fill="#2a2421" />

        {/* Sculpted lipstick column */}
        <rect x="86" y="286" width="38" height="96" rx="4" fill="#2a2421" />
        <rect x="89" y="264" width="32" height="24" rx="2" fill="url(#brassBevel)" />
        <path d="M93 264 L93 226 L117 238 L117 264 Z" fill="url(#lipstickShade)" />

        {/* Angled blending brush across stone edge */}
        <line x1="128" y1="422" x2="352" y2="396" stroke="#2a2421" strokeWidth="9" strokeLinecap="round" />
        <line x1="336" y1="398" x2="386" y2="392" stroke="url(#brassBevel)" strokeWidth="11" strokeLinecap="round" />
        <ellipse cx="404" cy="390" rx="22" ry="10" fill="#4f3e36" transform="rotate(-6 404 390)" />
      </svg>
      {reasonLabel ? <span className="atelier-fallback-note">{reasonLabel}</span> : null}
    </div>
  );
}
