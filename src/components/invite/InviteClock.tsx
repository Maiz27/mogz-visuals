'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { phaseAt, type Phase } from '@/lib/invitePhase';

// Kept apart so only what shows the time renders every second; the rest of
// the card renders again only when the phase moves on.
const NowContext = createContext<number | null>(null);
const PhaseContext = createContext<Phase>('before');

/** Now, ticking each second; null until the client knows the time. */
export const useNow = () => useContext(NowContext);

/** Where the wedding day stands. */
export const usePhase = () => useContext(PhaseContext);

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
  return (
    <PhaseContext.Provider value={phase}>
      <NowContext.Provider value={now}>{children}</NowContext.Provider>
    </PhaseContext.Provider>
  );
};
