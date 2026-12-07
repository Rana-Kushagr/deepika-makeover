import { FINISH_MOODS, SKIN_UNDERTONES } from '../../data/makeupCatalog';
import type { FinishMood, UndertoneId } from '../../data/makeupCatalog';
import './HeroPaletteStudy.css';

interface HeroPaletteStudyProps {
  readonly selectedMood: FinishMood;
  readonly onSelectMood: (mood: FinishMood) => void;
  readonly selectedUndertoneId: UndertoneId;
  readonly onSelectUndertone: (toneId: UndertoneId) => void;
}

const PAN_COORDS: readonly { readonly cx: number; readonly cy: number; readonly r: number }[] = [
  { cx: 205, cy: 207, r: 27 },
  { cx: 277, cy: 207, r: 27 },
  { cx: 205, cy: 267, r: 24 },
  { cx: 277, cy: 267, r: 24 },
];

export function HeroPaletteStudy({
  selectedMood,
  onSelectMood,
  selectedUndertoneId,
  onSelectUndertone,
}: HeroPaletteStudyProps) {
  const activeUndertone =
    SKIN_UNDERTONES.find((tone) => tone.id === selectedUndertoneId) ?? SKIN_UNDERTONES[1]!;

  return (
    <div className="vanity-study-card">
      <div className="vanity-study-header">
        <div>
          <p className="eyebrow vanity-eyebrow">Interactive Palette Study</p>
          <p className="vanity-study-title">
            {selectedMood.name}{' '}
            <span className="vanity-sheen-badge">{selectedMood.sheenLevel}</span>
          </p>
        </div>
      </div>

      {/* Pure 2D Interactive SVG Makeup Vanity */}
      <div className="vanity-svg-stage">
        <svg
          viewBox="0 0 560 390"
          width="560"
          height="390"
          className="vanity-svg"
          role="img"
          aria-labelledby="vanity-svg-title"
        >
          <title id="vanity-svg-title">
            Interactive 2D makeup vanity showing the {selectedMood.name} palette ({selectedMood.sheenLevel})
            paired with {activeUndertone.label} skin undertone swatches
          </title>

          <defs>
            {/* Subtle matte grain pattern for Bridal Velvet */}
            <pattern id="matteGrainPattern" width="6" height="6" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="0.65" fill="#23191B" opacity="0.16" />
              <circle cx="4.5" cy="4.2" r="0.55" fill="#FAF6F2" opacity="0.12" />
            </pattern>

            {/* Warm radial shimmer sheen for Sangeet Bronze */}
            <radialGradient id="bronzeShimmerSheen" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#FFF2D6" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#D4AF7A" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#23191B" stopOpacity="0.12" />
            </radialGradient>

            {/* Soft satin diagonal gloss for Editorial Plum */}
            <linearGradient id="satinBerrySheen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FAF6F2" stopOpacity="0.32" />
              <stop offset="45%" stopColor="#FAF6F2" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#23191B" stopOpacity="0.18" />
            </linearGradient>
          </defs>

          {/* Linen Vanity Tray */}
          <rect
            x="24"
            y="24"
            width="512"
            height="342"
            rx="14"
            fill="#F2EAE3"
            stroke="#C7B6AA"
            strokeWidth="1.5"
          />
          <rect
            x="36"
            y="36"
            width="488"
            height="318"
            rx="9"
            fill="#FAF6F2"
            stroke="#E3D7CE"
            strokeWidth="1"
          />

          {/* Compact Lid (Open Mirror Lid) */}
          <rect
            x="146"
            y="48"
            width="190"
            height="112"
            rx="10"
            fill="#8C6239"
            stroke="#6C4927"
            strokeWidth="1.5"
          />
          <rect
            x="158"
            y="58"
            width="166"
            height="92"
            rx="6"
            fill="#322628"
            stroke="#D4AF7A"
            strokeWidth="1"
          />
          {/* Crisp editorial mirror reflection strips */}
          <polygon points="172,64 206,64 174,144 164,144" fill="#FAF6F2" opacity="0.14" />
          <polygon points="214,64 228,64 196,144 182,144" fill="#FAF6F2" opacity="0.08" />

          {/* Hinge */}
          <rect x="176" y="158" width="130" height="8" rx="3" fill="#6C4927" />

          {/* Open 4-Pan Compact Tray */}
          <rect
            x="146"
            y="165"
            width="190"
            height="138"
            rx="10"
            fill="#8C6239"
            stroke="#6C4927"
            strokeWidth="1.5"
          />
          <rect
            x="158"
            y="174"
            width="166"
            height="118"
            rx="6"
            fill="#23191B"
            stroke="#544548"
            strokeWidth="1"
          />

          {/* 4 Pressed Pigment Pans */}
          {PAN_COORDS.map((pos, index) => {
            const panColor = selectedMood.panColors[index] ?? '#6e2b3a';
            return (
              <g key={selectedMood.panLabels[index]}>
                <circle
                  cx={pos.cx}
                  cy={pos.cy}
                  r={pos.r + 2.5}
                  fill="none"
                  stroke="#D4AF7A"
                  strokeWidth="1.2"
                />
                <circle
                  cx={pos.cx}
                  cy={pos.cy}
                  r={pos.r}
                  fill={panColor}
                  className="vanity-animated-fill"
                />

                {/* Finish sheen treatment per signature mood */}
                {selectedMood.id === 'bridal-velvet' ? (
                  <circle cx={pos.cx} cy={pos.cy} r={pos.r} fill="url(#matteGrainPattern)" />
                ) : null}

                {selectedMood.id === 'luminous-dew' ? (
                  <path
                    d={`M ${pos.cx - pos.r * 0.62} ${pos.cy - pos.r * 0.1} A ${pos.r * 0.72} ${pos.r * 0.72} 0 0 1 ${pos.cx + pos.r * 0.28} ${pos.cy - pos.r * 0.66}`}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity="0.72"
                  />
                ) : null}

                {selectedMood.id === 'sangeet-bronze' ? (
                  <>
                    <circle cx={pos.cx} cy={pos.cy} r={pos.r} fill="url(#bronzeShimmerSheen)" />
                    <circle
                      cx={pos.cx - pos.r * 0.3}
                      cy={pos.cy - pos.r * 0.3}
                      r="2.2"
                      fill="#FFF5DE"
                      opacity="0.82"
                    />
                  </>
                ) : null}

                {selectedMood.id === 'editorial-plum' ? (
                  <ellipse
                    cx={pos.cx - 3}
                    cy={pos.cy - 4}
                    rx={pos.r * 0.72}
                    ry={pos.r * 0.54}
                    fill="url(#satinBerrySheen)"
                    transform={`rotate(-25 ${pos.cx} ${pos.cy})`}
                  />
                ) : null}
              </g>
            );
          })}

          {/* Sleek Antique-Bronze Lipstick Tube with Angled Bullet */}
          <g transform="translate(396, 128)">
            {/* Base Barrel */}
            <rect
              x="0"
              y="72"
              width="48"
              height="96"
              rx="4"
              fill="#23191B"
              stroke="#544548"
              strokeWidth="1"
            />
            <rect x="6" y="76" width="8" height="88" fill="#FAF6F2" opacity="0.1" />
            {/* Antique Bronze Collar */}
            <rect
              x="3"
              y="46"
              width="42"
              height="26"
              rx="2"
              fill="#8C6239"
              stroke="#6C4927"
              strokeWidth="1"
            />
            <line x1="3" y1="53" x2="45" y2="53" stroke="#D4AF7A" strokeWidth="1" opacity="0.6" />
            {/* Angled Sculpted Bullet */}
            <path
              d="M 10 46 L 10 10 C 10 4, 38 14, 38 22 L 38 46 Z"
              fill={selectedMood.lipstickColor}
              className="vanity-animated-fill"
            />
            {/* Specular edge along lipstick bullet */}
            <path d="M 15 44 L 15 13" stroke="#FAF6F2" strokeWidth="1.5" opacity="0.3" />
          </g>

          {/* Fine-Bristle Makeup Brush resting on the linen tray */}
          <g transform="translate(56, 326)">
            {/* Tapered Handle */}
            <path
              d="M 0 0 L 244 -4 L 244 4 L 0 2 Z"
              fill="#23191B"
            />
            {/* Antique-Bronze Ferrule */}
            <rect x="242" y="-6.5" width="44" height="13" rx="2" fill="#8C6239" />
            <line x1="250" y1="-6.5" x2="250" y2="6.5" stroke="#D4AF7A" strokeWidth="1" />
            {/* Fine-Bristle Head */}
            <path
              d="M 286 -6.5 C 314 -12, 336 -7, 344 0 C 336 7, 314 12, 286 6.5 Z"
              fill="#544548"
            />
            {/* Fine Bristle Linework */}
            <line x1="290" y1="-3" x2="334" y2="-2" stroke="#8C6239" strokeWidth="0.7" opacity="0.6" />
            <line x1="290" y1="0" x2="339" y2="0" stroke="#FAF6F2" strokeWidth="0.6" opacity="0.3" />
            <line x1="290" y1="3" x2="332" y2="2.5" stroke="#8C6239" strokeWidth="0.7" opacity="0.6" />
          </g>
        </svg>
      </div>

      {/* 4 Signature Look Mood Controls */}
      <div className="vanity-controls-block">
        <div className="vanity-mood-grid" role="group" aria-label="Select signature makeup look">
          {FINISH_MOODS.map((mood) => {
            const isSelected = mood.id === selectedMood.id;
            return (
              <button
                key={mood.id}
                type="button"
                aria-pressed={isSelected}
                className={`vanity-mood-btn ${isSelected ? 'is-selected' : ''}`}
                onClick={() => onSelectMood(mood)}
              >
                <span className="vanity-mood-dots" aria-hidden="true">
                  {mood.panColors.slice(0, 3).map((hex) => (
                    <span key={hex} className="vanity-mood-dot" style={{ backgroundColor: hex }} />
                  ))}
                </span>
                <span className="vanity-mood-name">{mood.name}</span>
              </button>
            );
          })}
        </div>

        {/* Compact 3-button Skin Undertone Preview */}
        <div className="undertone-block">
          <div className="undertone-block-head">
            <span className="undertone-heading-label">Skin undertone swatch preview</span>
            <span className="undertone-active-name">{activeUndertone.label}</span>
          </div>

          <div
            className="undertone-btn-row"
            role="group"
            aria-label="Preview swatches on skin undertone"
          >
            {SKIN_UNDERTONES.map((tone) => {
              const isSelected = tone.id === activeUndertone.id;
              return (
                <button
                  key={tone.id}
                  type="button"
                  aria-pressed={isSelected}
                  className={`undertone-tone-btn ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => onSelectUndertone(tone.id)}
                >
                  <span
                    className="undertone-swatch-circle"
                    style={{ backgroundColor: tone.toneHex }}
                    aria-hidden="true"
                  />
                  <span>{tone.label}</span>
                </button>
              );
            })}
          </div>

          {/* 4 Swatches Previewed directly on the Chosen Skin Tone */}
          <div
            className="undertone-skin-strip"
            style={{
              backgroundColor: activeUndertone.toneHex,
              color: activeUndertone.textOnTone,
            }}
          >
            <ul
              className="skin-strip-swatches"
              aria-label={`${selectedMood.name} shades previewed on ${activeUndertone.label} skin tone`}
            >
              {selectedMood.panColors.map((hex, index) => (
                <li key={selectedMood.panLabels[index]} className="skin-swatch-chip">
                  <span
                    className="skin-swatch-dot"
                    style={{ backgroundColor: hex }}
                    aria-hidden="true"
                  />
                  <span className="skin-swatch-label">{selectedMood.panLabels[index]}</span>
                </li>
              ))}
            </ul>
            <p className="skin-strip-guidance">{activeUndertone.guidance}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
