import { describe, expect, it } from 'vitest';
import { DAY, PHASES, PREVIEW_AT, isPhase, phaseAt } from './invitePhase';

describe('phaseAt', () => {
  it('starts the day at the blessing, 10:00 in Juba', () => {
    expect(DAY.start).toBe(Date.parse('2026-12-12T08:00:00Z'));
    expect(phaseAt(DAY.start - 1)).toBe('before');
    expect(phaseAt(DAY.start)).toBe('blessing');
  });

  it('moves to the reception at 17:00 and past the day at 22:00', () => {
    expect(phaseAt(DAY.reception - 1)).toBe('blessing');
    expect(phaseAt(DAY.reception)).toBe('reception');
    expect(phaseAt(DAY.end - 1)).toBe('reception');
    expect(phaseAt(DAY.end)).toBe('after');
  });

  it('previews each phase at a moment inside it', () => {
    for (const phase of PHASES) expect(phaseAt(PREVIEW_AT[phase])).toBe(phase);
  });
});

describe('isPhase', () => {
  it('accepts only the four phases', () => {
    expect(isPhase('after')).toBe(true);
    expect(isPhase('later')).toBe(false);
    expect(isPhase(null)).toBe(false);
  });
});
