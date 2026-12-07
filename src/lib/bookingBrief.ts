import type { DisciplineId, FinishMood, UndertoneId } from '../data/makeupCatalog';

export interface BookingBriefInput {
  readonly clientName: string;
  readonly eventDate: string;
  readonly areaInDelhi: string;
  readonly serviceId: DisciplineId;
  readonly finishMoodId: FinishMood['id'];
  readonly undertoneId: UndertoneId;
  readonly guestCount: string;
  readonly estimatedChairTime: string;
  readonly lightingContext: string;
  readonly skinNotes: string;
  readonly companyWebsite: string;
}

export type BookingFieldErrors = Partial<Record<keyof BookingBriefInput, string>>;

export interface ValidationResult {
  readonly isValid: boolean;
  readonly isBotTrap: boolean;
  readonly errors: BookingFieldErrors;
}

export const INITIAL_BOOKING_INPUT: BookingBriefInput = {
  clientName: '',
  eventDate: '',
  areaInDelhi: '',
  serviceId: 'bridal',
  finishMoodId: 'bridal-velvet',
  undertoneId: 'neutral-wheat',
  guestCount: '1',
  estimatedChairTime: '185 min',
  lightingContext: 'Evening ballroom / warm indoor lighting',
  skinNotes: '',
  companyWebsite: '',
};

export function validateBookingBrief(
  input: BookingBriefInput,
  todayIso: string = new Date().toISOString().slice(0, 10),
): ValidationResult {
  if (input.companyWebsite.trim().length > 0) {
    return {
      isValid: false,
      isBotTrap: true,
      errors: {},
    };
  }

  const errors: BookingFieldErrors = {};

  if (input.clientName.trim().length < 2) {
    errors.clientName = 'Enter your name (at least 2 characters) so we can address your look plan.';
  } else if (input.clientName.trim().length > 80) {
    errors.clientName = 'Keep the name under 80 characters.';
  }

  if (!input.eventDate.trim()) {
    errors.eventDate = 'Select a target event or consultation date.';
  } else if (input.eventDate < todayIso) {
    errors.eventDate = 'Choose today or an upcoming date.';
  }

  if (input.areaInDelhi.trim().length < 3) {
    errors.areaInDelhi =
      'Specify a venue or locality in Delhi NCR (e.g., South Extension, Chanakyapuri).';
  } else if (input.areaInDelhi.trim().length > 120) {
    errors.areaInDelhi = 'Keep the venue or locality note under 120 characters.';
  }

  const parsedGuests = Number(input.guestCount);
  if (!Number.isInteger(parsedGuests) || parsedGuests < 1 || parsedGuests > 25) {
    errors.guestCount = 'Enter a whole number of looks between 1 and 25.';
  }

  if (input.skinNotes.trim().length > 500) {
    errors.skinNotes = 'Keep skin, sensitivity, or outfit notes under 500 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    isBotTrap: false,
    errors,
  };
}

export function formatBookingBriefText(
  input: BookingBriefInput,
  serviceTitle: string,
  finishName: string,
  undertoneLabel: string,
): string {
  const lines = [
    'DEEPIKA MAKEOVER — LOOK PLAN & CONSULTATION MESSAGE',
    'Location Base: Delhi NCR',
    '----------------------------------------',
    `Client Name: ${input.clientName.trim()}`,
    `Target Date: ${input.eventDate}`,
    `Delhi NCR Area / Venue: ${input.areaInDelhi.trim()}`,
    `Makeup Discipline: ${serviceTitle}`,
    `Finish Mood: ${finishName}`,
    `Skin Undertone: ${undertoneLabel}`,
    `Number of Looks: ${input.guestCount}`,
    `Estimated Chair Time: ${input.estimatedChairTime}`,
    `Lighting Environment: ${input.lightingContext}`,
    `Skin, Sensitivity & Outfit Notes: ${
      input.skinNotes.trim() ? input.skinNotes.trim() : 'None specified yet'
    }`,
    'Fee Quote: By consultation (scope-based)',
    '----------------------------------------',
    'Prepared client-side via Deepika Makeover.',
  ];
  return lines.join('\n');
}
