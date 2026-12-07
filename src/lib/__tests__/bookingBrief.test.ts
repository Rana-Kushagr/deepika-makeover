import { describe, expect, it } from 'vitest';
import {
  buildCanonicalUrl,
  buildEmailHref,
  buildInstagramHref,
  buildPhoneHref,
  buildWhatsappHref,
  sanitizeContactHref,
} from '../../config/studio';
import {
  INITIAL_BOOKING_INPUT,
  formatBookingBriefText,
  validateBookingBrief,
} from '../bookingBrief';

describe('sanitizeContactHref', () => {
  it('allows https, http, tel, and mailto protocols', () => {
    expect(sanitizeContactHref('https://instagram.com/deepikamakeover')).toBe(
      'https://instagram.com/deepikamakeover',
    );
    expect(sanitizeContactHref('tel:+911123456789')).toBe('tel:+911123456789');
    expect(sanitizeContactHref('mailto:studio@example.com')).toBe('mailto:studio@example.com');
  });

  it('rejects unsafe javascript and data schemes', () => {
    expect(sanitizeContactHref('javascript:alert(1)')).toBeNull();
    expect(sanitizeContactHref('data:text/html,<script>alert(1)</script>')).toBeNull();
    expect(sanitizeContactHref(null)).toBeNull();
    expect(sanitizeContactHref('   ')).toBeNull();
  });

  it('builds safe URLs from studio contact config fields when populated', () => {
    expect(buildWhatsappHref('91 98100 00000', 'Hello Deepika')).toBe(
      'https://wa.me/919810000000?text=Hello%20Deepika',
    );
    expect(buildWhatsappHref(null, 'Hello')).toBeNull();
    expect(buildPhoneHref('+91 98100 00000')).toBe('tel:+919810000000');
    expect(buildInstagramHref('@deepikamakeover')).toBe(
      'https://instagram.com/deepikamakeover',
    );
    expect(buildEmailHref('hello@deepikamakeover.com')).toBe(
      'mailto:hello@deepikamakeover.com',
    );
    expect(buildCanonicalUrl('/services', 'https://deepikamakeover.com/')).toBe(
      'https://deepikamakeover.com/services',
    );
    expect(buildCanonicalUrl('/', 'https://deepikamakeover.com')).toBe(
      'https://deepikamakeover.com/',
    );
  });
});

describe('validateBookingBrief', () => {
  it('flags missing required fields clearly', () => {
    const result = validateBookingBrief(INITIAL_BOOKING_INPUT, '2026-12-07');
    expect(result.isValid).toBe(false);
    expect(result.isBotTrap).toBe(false);
    expect(result.errors.clientName).toBeDefined();
    expect(result.errors.eventDate).toBeDefined();
    expect(result.errors.areaInDelhi).toBeDefined();
  });

  it('rejects past dates and invalid guest counts', () => {
    const result = validateBookingBrief(
      {
        ...INITIAL_BOOKING_INPUT,
        clientName: 'Ananya Verma',
        eventDate: '2026-12-01',
        areaInDelhi: 'Vasant Kunj',
        guestCount: '30',
      },
      '2026-12-07',
    );
    expect(result.isValid).toBe(false);
    expect(result.errors.eventDate).toMatch(/upcoming/i);
    expect(result.errors.guestCount).toMatch(/1 and 25/i);
  });

  it('detects filled honeypot field as bot trap', () => {
    const result = validateBookingBrief(
      {
        ...INITIAL_BOOKING_INPUT,
        clientName: 'Bot User',
        eventDate: '2026-12-20',
        areaInDelhi: 'Saket',
        companyWebsite: 'https://spam.example',
      },
      '2026-12-07',
    );
    expect(result.isValid).toBe(false);
    expect(result.isBotTrap).toBe(true);
  });

  it('formats a structured message including undertone and chair time', () => {
    const input = {
      ...INITIAL_BOOKING_INPUT,
      clientName: 'Meera Kapoor',
      eventDate: '2026-12-24',
      areaInDelhi: 'Chanakyapuri, New Delhi',
      guestCount: '2',
      estimatedChairTime: '4 hr 10 min',
      skinNotes: 'Dry cheeks, wears contact lenses',
    };
    const validation = validateBookingBrief(input, '2026-12-07');
    expect(validation.isValid).toBe(true);

    const brief = formatBookingBriefText(
      input,
      'Bridal HD & Airbrush Couture',
      'Bridal Velvet',
      'Rich Caramel',
    );
    expect(brief).toContain('Meera Kapoor');
    expect(brief).toContain('Chanakyapuri, New Delhi');
    expect(brief).toContain('Bridal HD & Airbrush Couture');
    expect(brief).toContain('Rich Caramel');
    expect(brief).toContain('4 hr 10 min');
  });
});
