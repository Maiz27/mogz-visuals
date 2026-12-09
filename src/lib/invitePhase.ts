import { INVITE } from './invite';

/**
 * Where the wedding day stands, so the card reads right before, during and
 * after it. Times are Juba's (CAT, UTC+2).
 */
export const DAY = {
  start: Date.parse(INVITE.date.iso),
  reception: Date.parse('2026-12-12T17:00:00+02:00'),
  // As in the calendar event: the reception ends at 22:00.
  end: Date.parse('2026-12-12T22:00:00+02:00'),
};

export type Phase = 'before' | 'blessing' | 'reception' | 'after';

export const phaseAt = (now: number): Phase =>
  now < DAY.start ? 'before' : now < DAY.reception ? 'blessing' : now < DAY.end ? 'reception' : 'after';
