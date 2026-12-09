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

export const PHASES = ['before', 'blessing', 'reception', 'after'] as const;
export type Phase = (typeof PHASES)[number];

export const isPhase = (value: unknown): value is Phase => PHASES.includes(value as Phase);

export const phaseAt = (now: number): Phase =>
  now < DAY.start ? 'before' : now < DAY.reception ? 'blessing' : now < DAY.end ? 'reception' : 'after';

const DAY_MS = 86_400_000;
const MINUTE_MS = 60_000;

/** The moment `?phase=` previews: a clock set to then, so the countdown still ticks. */
export const PREVIEW_AT: Record<Phase, number> = {
  before: DAY.start - 3 * DAY_MS - 5 * 3_600_000,
  blessing: DAY.start + 20 * MINUTE_MS,
  reception: DAY.reception + 20 * MINUTE_MS,
  after: DAY.start + 12 * DAY_MS + 3 * 3_600_000,
};
