import { describe, expect, it } from 'vitest';
import { calculateChairTime, formatMinutesAsDuration } from '../chairTime';
import {
  buildPrepSchedule,
  validatePrepEventDate,
} from '../prepPlanner';

describe('prepPlanner', () => {
  it('rejects past dates and accepts today or future dates', () => {
    expect(validatePrepEventDate('2026-12-01', '2026-12-07')).toMatch(/upcoming date/i);
    expect(validatePrepEventDate('2026-12-07', '2026-12-07')).toBeNull();
    expect(validatePrepEventDate('2027-01-15', '2026-12-07')).toBeNull();
  });

  it('computes 4 exact backward milestones from event date', () => {
    const steps = buildPrepSchedule('2027-02-10', '2026-12-07');
    expect(steps).toHaveLength(4);
    expect(steps.map((s) => s.targetDateIso)).toEqual([
      '2027-01-13',
      '2027-02-03',
      '2027-02-08',
      '2027-02-10',
    ]);
    expect(steps.every((s) => !s.isWindowPassed)).toBe(true);
  });

  it('flags already-elapsed prep windows honestly for close dates', () => {
    const steps = buildPrepSchedule('2026-12-10', '2026-12-07');
    expect(steps).toHaveLength(4);
    expect(steps[0]?.isWindowPassed).toBe(true);
    expect(steps[1]?.isWindowPassed).toBe(true);
    expect(steps[2]?.isWindowPassed).toBe(false);
    expect(steps[3]?.isWindowPassed).toBe(false);
  });
});

describe('calculateChairTime', () => {
  it('formats durations cleanly', () => {
    expect(formatMinutesAsDuration(0)).toBe('0 min');
    expect(formatMinutesAsDuration(45)).toBe('45 min');
    expect(formatMinutesAsDuration(120)).toBe('2 hr');
    expect(formatMinutesAsDuration(295)).toBe('4 hr 55 min');
  });

  it('calculates total studio/venue chair time for bridal + party looks', () => {
    const estimate = calculateChairTime({
      primaryDisciplineId: 'bridal',
      includeLeadLook: true,
      partyLooksCount: 2,
    });
    expect(estimate.totalLooks).toBe(3);
    expect(estimate.leadMinutes).toBe(165);
    expect(estimate.partyMinutes).toBe(130);
    expect(estimate.setupBufferMinutes).toBe(20);
    expect(estimate.totalMinutes).toBe(315);
    expect(estimate.formattedDuration).toBe('5 hr 15 min');
    expect(estimate.feePolicy).toBe('By consultation (scope-based)');
  });
});
