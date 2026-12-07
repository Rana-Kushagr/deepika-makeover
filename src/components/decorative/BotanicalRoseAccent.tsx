interface BotanicalRoseAccentProps {
  readonly color: string;
  readonly opacity: number;
  readonly positionClass: string;
}

export function BotanicalRoseAccent({
  color,
  opacity,
  positionClass,
}: BotanicalRoseAccentProps) {
  return (
    <div
      className={`botanical-watermark ${positionClass}`}
      style={{ color, opacity }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 220 240"
        width="220"
        height="240"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="botanical-watermark-svg"
      >
        {/* Engraving-style rose stem */}
        <path d="M188 22C162 56 144 96 130 144C120 176 112 204 102 228" />
        {/* Upper bloom petals */}
        <path d="M148 56C136 42 142 22 162 20C178 18 190 30 186 46C182 62 162 66 148 56Z" />
        <path d="M156 48C152 38 158 29 168 30C176 31 180 39 175 47C170 53 160 53 156 48Z" />
        <path d="M161 42C161 36 167 34 170 38C172 42 167 47 162 45" />
        {/* Delicate sepal strokes */}
        <path d="M148 56C136 60 128 68 124 76" />
        <path d="M178 58C186 64 190 74 188 84" />
        {/* Left botanical leaf */}
        <path d="M142 104C116 94 90 100 72 118C94 128 120 122 142 104Z" />
        <path d="M140 105C116 109 96 113 76 117" />
        {/* Right botanical leaf */}
        <path d="M126 154C152 146 178 154 194 174C172 182 146 174 126 154Z" />
        <path d="M129 155C151 160 172 166 190 172" />
        {/* Lower bud leaf */}
        <path d="M114 190C94 184 74 190 60 204C78 212 98 206 114 190Z" />
      </svg>
    </div>
  );
}
