import { MAKEUP_DISCIPLINES } from '../data/makeupCatalog';
import type { DisciplineId } from '../data/makeupCatalog';

export interface ChairTimeInput {
  readonly primaryDisciplineId: DisciplineId;
  readonly includeLeadLook: boolean;
  readonly partyLooksCount: number;
}

export interface ChairTimeEstimate {
  readonly totalLooks: number;
  readonly leadMinutes: number;
  readonly partyMinutes: number;
  readonly setupBufferMinutes: number;
  readonly totalMinutes: number;
  readonly formattedDuration: string;
  readonly artistNote: string;
  readonly feePolicy: string;
}

const PARTY_LOOK_MINUTES = 65;
const SETUP_SANITIZATION_BUFFER_MINUTES = 20;

export function formatMinutesAsDuration(totalMinutes: number): string {
  if (totalMinutes <= 0) {
    return '0 min';
  }
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  if (hours === 0) {
    return `${mins} min`;
  }
  if (mins === 0) {
    return `${hours} hr`;
  }
  return `${hours} hr ${mins} min`;
}

export function calculateChairTime(input: ChairTimeInput): ChairTimeEstimate {
  const discipline =
    MAKEUP_DISCIPLINES.find((d) => d.id === input.primaryDisciplineId) ?? MAKEUP_DISCIPLINES[0]!;

  const safePartyCount = Math.max(0, Math.min(20, Math.floor(input.partyLooksCount)));
  const leadCount = input.includeLeadLook ? 1 : 0;
  const totalLooks = leadCount + safePartyCount;

  const leadMinutes = leadCount * discipline.baseMinutes;
  const partyMinutes = safePartyCount * PARTY_LOOK_MINUTES;
  const setupBufferMinutes = totalLooks > 0 ? SETUP_SANITIZATION_BUFFER_MINUTES : 0;
  const totalMinutes = leadMinutes + partyMinutes + setupBufferMinutes;

  let artistNote: string;
  if (totalLooks === 0) {
    artistNote = 'Select at least 1 look to calculate chair timing.';
  } else if (totalLooks === 1) {
    artistNote = '1 lead artist session with dedicated sanitization reset.';
  } else if (totalLooks <= 3) {
    artistNote = 'Single lead artist (or staggered schedule for concurrent readiness).';
  } else {
    artistNote = 'Lead artist + supporting team recommended so everyone finishes on time.';
  }

  return {
    totalLooks,
    leadMinutes,
    partyMinutes,
    setupBufferMinutes,
    totalMinutes,
    formattedDuration: formatMinutesAsDuration(totalMinutes),
    artistNote,
    feePolicy: 'By consultation (scope-based)',
  };
}
