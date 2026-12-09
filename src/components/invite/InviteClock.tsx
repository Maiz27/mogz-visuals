'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { phaseAt, type Phase } from '@/lib/invitePhase';

type Clock = {
  /** Now; null until the client knows the time. */
  now: number | null;
  phase: Phase;
};

const ClockContext = createContext<Clock>({ now: null, phase: 'before' });

export const useInviteClock = () => useContext(ClockContext);

/** One ticking clock for the whole card, so every part agrees on where the day stands. */
export const InviteClockProvider = ({ children }: { children: ReactNode }) => {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const phase = now === null ? 'before' : phaseAt(now);
  return <ClockContext.Provider value={{ now, phase }}>{children}</ClockContext.Provider>;
};
