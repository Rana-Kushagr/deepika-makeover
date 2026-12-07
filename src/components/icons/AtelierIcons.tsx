import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & {
  readonly size?: number;
};

function createBaseProps(size: number, props: SVGProps<SVGSVGElement>): SVGProps<SVGSVGElement> {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.4,
    strokeLinecap: 'square',
    strokeLinejoin: 'miter',
    'aria-hidden': true,
    ...props,
  };
}

export function AtelierArrowIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg {...createBaseProps(size, rest)}>
      <path d="M4 12h15" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

export function AtelierArrowLeftIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg {...createBaseProps(size, rest)}>
      <path d="M20 12H5" />
      <path d="M11 6l-6 6 6 6" />
    </svg>
  );
}

export function AtelierMenuIcon({ size = 20, ...rest }: IconProps) {
  return (
    <svg {...createBaseProps(size, rest)}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h12" />
    </svg>
  );
}

export function AtelierCloseIcon({ size = 20, ...rest }: IconProps) {
  return (
    <svg {...createBaseProps(size, rest)}>
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </svg>
  );
}

export function AtelierCheckIcon({ size = 15, ...rest }: IconProps) {
  return (
    <svg {...createBaseProps(size, rest)}>
      <path d="M4.5 12.5l5 5L19.5 7" />
    </svg>
  );
}

export function AtelierBrushIcon({ size = 18, ...rest }: IconProps) {
  return (
    <svg {...createBaseProps(size, rest)}>
      <path d="M14.5 4.5l5 5-8.5 8.5-3.2.8.8-3.2 8.5-8.5" />
      <path d="M12.5 6.5l5 5" />
      <path d="M7.8 18.8C6 20.5 4 20 3.5 19.5c1-1.2.8-2.8 2.2-4.2" />
    </svg>
  );
}

export function AtelierShieldIcon({ size = 18, ...rest }: IconProps) {
  return (
    <svg {...createBaseProps(size, rest)}>
      <path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z" />
      <path d="M8.8 12.2l2.3 2.3 4.2-4.4" />
    </svg>
  );
}

export function AtelierPinIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg {...createBaseProps(size, rest)}>
      <path d="M12 21s6-5.7 6-11a6 6 0 1 0-12 0c0 5.3 6 11 6 11z" />
      <circle cx="12" cy="10" r="2" />
    </svg>
  );
}

export function AtelierPhoneIcon({ size = 15, ...rest }: IconProps) {
  return (
    <svg {...createBaseProps(size, rest)}>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2C9.8 21 3 14.2 3 6a2 2 0 0 1 2-2z" />
    </svg>
  );
}

export function AtelierCameraIcon({ size = 15, ...rest }: IconProps) {
  return (
    <svg {...createBaseProps(size, rest)}>
      <rect x="4" y="6" width="16" height="13" rx="2" />
      <circle cx="12" cy="12.5" r="3.2" />
      <path d="M8.5 6l1-2h5l1 2" />
    </svg>
  );
}

export function AtelierInfoIcon({ size = 17, ...rest }: IconProps) {
  return (
    <svg {...createBaseProps(size, rest)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" />
      <path d="M12 8h.01" />
    </svg>
  );
}

export function AtelierAlertIcon({ size = 15, ...rest }: IconProps) {
  return (
    <svg {...createBaseProps(size, rest)}>
      <path d="M12 4l9 16H3L12 4z" />
      <path d="M12 10v4" />
      <path d="M12 17h.01" />
    </svg>
  );
}

export function AtelierCopyIcon({ size = 15, ...rest }: IconProps) {
  return (
    <svg {...createBaseProps(size, rest)}>
      <rect x="9" y="9" width="11" height="11" rx="1.5" />
      <path d="M5 15H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 3h9a1.5 1.5 0 0 1 1.5 1.5V6" />
    </svg>
  );
}

export function AtelierDownloadIcon({ size = 15, ...rest }: IconProps) {
  return (
    <svg {...createBaseProps(size, rest)}>
      <path d="M12 4v11" />
      <path d="M7.5 11.5L12 16l4.5-4.5" />
      <path d="M4 19.5h16" />
    </svg>
  );
}

export function AtelierEditIcon({ size = 15, ...rest }: IconProps) {
  return (
    <svg {...createBaseProps(size, rest)}>
      <path d="M4 20h4l10.5-10.5-4-4L4 16v4z" />
      <path d="M12.5 7.5l4 4" />
    </svg>
  );
}

export function AtelierResetIcon({ size = 15, ...rest }: IconProps) {
  return (
    <svg {...createBaseProps(size, rest)}>
      <path d="M4 12a8 8 0 1 0 2.3-5.6L4 8.5" />
      <path d="M4 4v4.5h4.5" />
    </svg>
  );
}

export function AtelierSparkleIcon({ size = 17, ...rest }: IconProps) {
  return (
    <svg {...createBaseProps(size, rest)}>
      <path d="M12 3v18" />
      <path d="M3 12h18" />
      <path d="M6.5 6.5l11 11" />
      <path d="M17.5 6.5l-11 11" />
    </svg>
  );
}
