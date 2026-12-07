import './BotanicalRoseAccent.css';

interface BotanicalRoseAccentProps {
  readonly color: string;
  readonly opacity: number;
  readonly positionClass: 'botanical-margin-right' | 'botanical-margin-left';
  readonly mirrored?: boolean;
}

export function BotanicalRoseAccent(props: BotanicalRoseAccentProps) {
  const { color, positionClass, mirrored = false } = props;
  const isDark = color.trim().toUpperCase() === '#D4AF7A';

  return (
    <div
      className={`botanical-rose-accent ${positionClass}`}
      aria-hidden="true"
    >
      <img
        src={`${import.meta.env.BASE_URL}rose-branch.jpg`}
        alt=""
        aria-hidden="true"
        width={544}
        height={713}
        loading="lazy"
        decoding="async"
        className={`pointer-events-none select-none botanical-rose-img ${
          isDark ? 'is-dark' : 'is-light'
        }${mirrored ? ' is-mirrored' : ''}`}
      />
    </div>
  );
}

interface BotanicalMobileDividerProps {
  readonly surface?: 'ivory' | 'linen';
}

export function BotanicalMobileDivider({ surface = 'ivory' }: BotanicalMobileDividerProps) {
  return (
    <div
      className={`botanical-mobile-divider botanical-divider-${surface}`}
      aria-hidden="true"
    >
      <span className="botanical-hairline-rule" />
    </div>
  );
}
