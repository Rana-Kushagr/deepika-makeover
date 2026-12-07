export interface StudioConfig {
  readonly brandName: string;
  readonly city: string;
  readonly serviceArea: string;
  readonly phoneDisplay: string | null;
  readonly phoneHref: string | null;
  readonly whatsappHref: string | null;
  readonly instagramHandle: string | null;
  readonly instagramHref: string | null;
  readonly email: string | null;
  readonly emailHref: string | null;
  readonly siteUrl: string;
}

/**
 * Validates external or contact URLs to block unsafe schemes (`javascript:`, `data:`).
 */
export function sanitizeContactHref(rawUrl: string | null | undefined): string | null {
  if (!rawUrl) {
    return null;
  }

  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    const allowedProtocols = ['https:', 'http:', 'tel:', 'mailto:'];
    if (allowedProtocols.includes(parsed.protocol)) {
      return trimmed;
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Single source of truth for Deepika Makeover business & contact details.
 * Phone, WhatsApp, Instagram, and Email remain `null` until supplied by the studio owner.
 */
export const STUDIO_CONFIG: StudioConfig = {
  brandName: 'Deepika Makeover',
  city: 'Delhi',
  serviceArea: 'Delhi NCR (South Delhi, Central Delhi, Gurugram, Noida)',
  phoneDisplay: null,
  phoneHref: sanitizeContactHref(null),
  whatsappHref: sanitizeContactHref(null),
  instagramHandle: null,
  instagramHref: sanitizeContactHref(null),
  email: null,
  emailHref: sanitizeContactHref(null),
  siteUrl: 'https://rana-kushagr.github.io/deepika-makeover',
};

export function hasDirectContactConfigured(config: StudioConfig = STUDIO_CONFIG): boolean {
  return Boolean(
    config.phoneHref || config.whatsappHref || config.instagramHref || config.emailHref,
  );
}
