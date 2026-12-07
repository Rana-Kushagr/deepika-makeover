export type PrepStepId = 'four-weeks' | 'one-week' | 'forty-eight-hours' | 'event-morning';

export interface PrepMilestone {
  readonly id: PrepStepId;
  readonly windowLabel: string;
  readonly title: string;
  readonly guidance: string;
  readonly targetDateIso: string;
  readonly targetDateLabel: string;
  readonly isWindowPassed: boolean;
}

export interface StoredPrepState {
  readonly eventDate: string;
  readonly completedIds: readonly PrepStepId[];
}

export const PREP_STORAGE_KEY = 'deepika_makeover_prep_planner_v1';

const MILESTONE_BLUEPRINTS: readonly {
  readonly id: PrepStepId;
  readonly offsetDays: number;
  readonly windowLabel: string;
  readonly title: string;
  readonly guidance: string;
}[] = [
  {
    id: 'four-weeks',
    offsetDays: 28,
    windowLabel: '4 Weeks Out',
    title: 'Barrier hydration & shade trial alignment',
    guidance:
      'Keep skincare calm, avoid untested actives, and book a shade trial if testing bridal HD vs. airbrush wear.',
  },
  {
    id: 'one-week',
    offsetDays: 7,
    windowLabel: '1 Week Out',
    title: 'Facial, brow shaping & hair colour cutoff',
    guidance:
      'Complete facials, waxing, and hair colour touch-ups now so skin redness or sensitivity settles before event week.',
  },
  {
    id: 'forty-eight-hours',
    offsetDays: 2,
    windowLabel: '48 Hours Out',
    title: 'Moisture lock & zero new exfoliants',
    guidance:
      'Pause peels or retinoids, hydrate steadily, and gather jewelry, hair extensions, and safety pins in one bag.',
  },
  {
    id: 'event-morning',
    offsetDays: 0,
    windowLabel: 'Event Morning',
    title: 'Clean prep arrival & front-open top',
    guidance:
      'Cleanse gently with light moisturizer only (skip flashback-heavy sunscreen under strobes) and wear a button-down top.',
  },
];

function parseIsoParts(iso: string): { y: number; m: number; d: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) {
    return null;
  }
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) {
    return null;
  }
  return { y, m, d };
}

function subtractDaysIso(eventDateIso: string, offsetDays: number): string {
  const parts = parseIsoParts(eventDateIso);
  if (!parts) {
    return eventDateIso;
  }
  const dt = new Date(parts.y, parts.m - 1, parts.d);
  dt.setDate(dt.getDate() - offsetDays);
  const yy = String(dt.getFullYear()).padStart(4, '0');
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  const dd = String(dt.getDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

function formatReadableDate(iso: string): string {
  const parts = parseIsoParts(iso);
  if (!parts) {
    return iso;
  }
  const dt = new Date(parts.y, parts.m - 1, parts.d);
  return dt.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function getTodayLocalIso(now: Date = new Date()): string {
  const yy = String(now.getFullYear()).padStart(4, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

export function validatePrepEventDate(
  eventDateIso: string,
  todayIso: string = getTodayLocalIso(),
): string | null {
  if (!eventDateIso.trim()) {
    return null;
  }
  if (!parseIsoParts(eventDateIso)) {
    return 'Enter a valid calendar date.';
  }
  if (eventDateIso < todayIso) {
    return 'Choose today or an upcoming date so your prep schedule is accurate.';
  }
  return null;
}

export function buildPrepSchedule(
  eventDateIso: string,
  todayIso: string = getTodayLocalIso(),
): readonly PrepMilestone[] {
  if (!eventDateIso || validatePrepEventDate(eventDateIso, todayIso) !== null) {
    return [];
  }

  return MILESTONE_BLUEPRINTS.map((step) => {
    const targetDateIso = subtractDaysIso(eventDateIso, step.offsetDays);
    return {
      id: step.id,
      windowLabel: step.windowLabel,
      title: step.title,
      guidance: step.guidance,
      targetDateIso,
      targetDateLabel: formatReadableDate(targetDateIso),
      isWindowPassed: targetDateIso < todayIso,
    };
  });
}

export function loadPrepPlannerState(): StoredPrepState {
  if (typeof window === 'undefined') {
    return { eventDate: '', completedIds: [] };
  }
  try {
    const raw = window.localStorage.getItem(PREP_STORAGE_KEY);
    if (!raw) {
      return { eventDate: '', completedIds: [] };
    }
    const parsed = JSON.parse(raw) as Partial<StoredPrepState>;
    const validIds: PrepStepId[] = Array.isArray(parsed.completedIds)
      ? parsed.completedIds.filter((id): id is PrepStepId =>
          MILESTONE_BLUEPRINTS.some((b) => b.id === id),
        )
      : [];
    return {
      eventDate: typeof parsed.eventDate === 'string' ? parsed.eventDate : '',
      completedIds: validIds,
    };
  } catch {
    return { eventDate: '', completedIds: [] };
  }
}

export function savePrepPlannerState(state: StoredPrepState): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(PREP_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota / private mode failures cleanly.
  }
}

export function clearPrepPlannerStorage(): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.removeItem(PREP_STORAGE_KEY);
  } catch {
    // Ignore storage access errors.
  }
}
