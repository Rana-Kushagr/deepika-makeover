export interface StudioOwnerSettings {
  /** Public phone number shown in Hero & Footer, e.g. '+91 98100 00000' */
  readonly studioPhone: string | null;
  /** WhatsApp number with country code digits only, e.g. '919810000000' */
  readonly whatsappNumber: string | null;
  /** Instagram handle or profile URL, e.g. '@deepikamakeover' */
  readonly instagramHandle: string | null;
  /** Studio booking email address, e.g. 'hello@deepikamakeover.com' */
  readonly studioEmail: string | null;
  /** Production domain URL — swap before live launch if using a different custom domain */
  readonly siteUrl: string;
  /** Primary service region displayed in Hero, Footer, and policy pages */
  readonly cityArea: string;
}

export interface StudioConfig extends StudioOwnerSettings {
  readonly brandName: string;
  readonly city: string;
  readonly serviceArea: string;
  readonly phoneDisplay: string | null;
  readonly phoneHref: string | null;
  readonly whatsappHref: string | null;
  readonly instagramHref: string | null;
  readonly email: string | null;
  readonly emailHref: string | null;
}

/**
 * ============================================================================
 * STUDIO OWNER CONFIGURATION — EDIT THESE FIELDS BEFORE HOSTINGER DEPLOYMENT
 * ============================================================================
 * Update `studioPhone`, `whatsappNumber`, `instagramHandle`, `studioEmail`,
 * `siteUrl`, and `cityArea` below before running `npm run build` and uploading
 * `dist/` to Hostinger's `public_html`.
 */
const STUDIO_OWNER_SETTINGS: StudioOwnerSettings = {
  studioPhone: null,
  whatsappNumber: null,
  instagramHandle: null,
  studioEmail: null,
  siteUrl: 'https://deepikamakeover.com',
  cityArea: 'Delhi NCR (South Delhi, Central Delhi, Gurugram, Noida)',
};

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

export function buildPhoneHref(rawPhone: string | null | undefined): string | null {
  if (!rawPhone) {
    return null;
  }
  const normalized = rawPhone.replace(/[^\d+]/g, '');
  if (normalized.replace(/\D/g, '').length < 7) {
    return null;
  }
  return sanitizeContactHref(`tel:${normalized}`);
}

export function buildWhatsappHref(
  rawNumber: string | null | undefined,
  prefillMessage?: string | null,
): string | null {
  if (!rawNumber) {
    return null;
  }
  const digits = rawNumber.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 15) {
    return null;
  }
  const base = `https://wa.me/${digits}`;
  const url = prefillMessage ? `${base}?text=${encodeURIComponent(prefillMessage)}` : base;
  return sanitizeContactHref(url);
}

export function buildInstagramHref(rawHandle: string | null | undefined): string | null {
  if (!rawHandle) {
    return null;
  }
  const trimmed = rawHandle.trim();
  if (!trimmed) {
    return null;
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return sanitizeContactHref(trimmed);
  }
  const cleanHandle = trimmed.replace(/^@+/, '').replace(/^\/+|\/+$/g, '');
  if (!cleanHandle || /\s/.test(cleanHandle)) {
    return null;
  }
  return sanitizeContactHref(`https://instagram.com/${cleanHandle}`);
}

export function buildEmailHref(rawEmail: string | null | undefined): string | null {
  if (!rawEmail) {
    return null;
  }
  const trimmed = rawEmail.trim();
  if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return null;
  }
  return sanitizeContactHref(`mailto:${trimmed}`);
}

export function formatInstagramDisplay(rawHandle: string | null | undefined): string | null {
  if (!rawHandle) {
    return null;
  }
  const trimmed = rawHandle.trim();
  if (!trimmed) {
    return null;
  }
  if (/^https?:\/\//i.test(trimmed)) {
    const slug = trimmed.replace(/\/+$/, '').split('/').pop();
    return slug ? `@${slug}` : trimmed;
  }
  return trimmed.startsWith('@') ? trimmed : `@${trimmed}`;
}

export function buildCanonicalUrl(pathname: string, baseSiteUrl = STUDIO_CONFIG.siteUrl): string {
  const cleanBase = baseSiteUrl.replace(/\/+$/, '');
  const cleanPath = pathname === '/' ? '/' : `/${pathname.replace(/^\/+/, '')}`;
  return cleanPath === '/' ? `${cleanBase}/` : `${cleanBase}${cleanPath}`;
}

export const STUDIO_CONFIG: StudioConfig = {
  brandName: 'Deepika Makeover',
  city: 'Delhi',
  ...STUDIO_OWNER_SETTINGS,
  serviceArea: STUDIO_OWNER_SETTINGS.cityArea,
  phoneDisplay: STUDIO_OWNER_SETTINGS.studioPhone,
  phoneHref: buildPhoneHref(STUDIO_OWNER_SETTINGS.studioPhone),
  whatsappHref: buildWhatsappHref(STUDIO_OWNER_SETTINGS.whatsappNumber),
  instagramHandle: formatInstagramDisplay(STUDIO_OWNER_SETTINGS.instagramHandle),
  instagramHref: buildInstagramHref(STUDIO_OWNER_SETTINGS.instagramHandle),
  email: STUDIO_OWNER_SETTINGS.studioEmail,
  emailHref: buildEmailHref(STUDIO_OWNER_SETTINGS.studioEmail),
};

export function hasDirectContactConfigured(config: StudioConfig = STUDIO_CONFIG): boolean {
  return Boolean(
    config.phoneHref || config.whatsappHref || config.instagramHref || config.emailHref,
  );
}
