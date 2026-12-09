'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { PHASES, PREVIEW_AT, isPhase, phaseAt, type Phase } from '@/lib/invitePhase';

type Clock = {
  /** Now, or the previewed moment; null until the client knows the time. */
  now: number | null;
  phase: Phase;
  preview: Phase | null;
  setPreview: (phase: Phase | null) => void;
};

const ClockContext = createContext<Clock>({ now: null, phase: 'before', preview: null, setPreview: () => {} });

export const useInviteClock = () => useContext(ClockContext);

/**
 * One ticking clock for the whole card. `?phase=before|blessing|reception|after`
 * sets it to a moment in that phase, to preview how the card reads then.
 */
export const InviteClockProvider = ({ children }: { children: ReactNode }) => {
  const [now, setNow] = useState<number | null>(null);
  const [preview, setPreviewState] = useState<Phase | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const p = new URLSearchParams(location.search).get('phase');
    if (isPhase(p)) setPreviewState(p);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const offset = preview ? PREVIEW_AT[preview] - Date.now() : 0;
    const tick = () => setNow(Date.now() + offset);
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [ready, preview]);

  const setPreview = (phase: Phase | null) => {
    const url = new URL(location.href);
    if (phase) url.searchParams.set('phase', phase);
    else url.searchParams.delete('phase');
    history.replaceState(null, '', url);
    setPreviewState(phase);
  };

  const phase = now === null ? 'before' : phaseAt(now);
  return <ClockContext.Provider value={{ now, phase, preview, setPreview }}>{children}</ClockContext.Provider>;
};

const LABELS: Record<Phase, string> = {
  before: 'Before',
  blessing: 'Blessing',
  reception: 'Reception',
  after: 'After',
};

/**
 * A switch for seeing the card in each phase. Shown in development, and on any
 * link that carries `?phase=`; guests never see it otherwise.
 */
export const PhasePreview = () => {
  const { phase, preview, setPreview } = useInviteClock();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    setShown(process.env.NODE_ENV === 'development' || new URLSearchParams(location.search).has('phase'));
  }, []);

  if (!shown) return null;
  return (
    <div
      role='group'
      aria-label='Preview the card at'
      className='fixed left-1/2 top-3 z-[60] flex -translate-x-1/2 items-center gap-1 rounded-full bg-black/75 p-1 text-[11px] text-white shadow-lg backdrop-blur'
    >
      {PHASES.map((p) => (
        <button
          key={p}
          type='button'
          aria-pressed={phase === p}
          onClick={() => setPreview(p)}
          className={`rounded-full px-2.5 py-1 transition-colors ${phase === p ? 'bg-white text-black' : 'hover:bg-white/15'}`}
        >
          {LABELS[p]}
        </button>
      ))}
      {preview && (
        <button
          type='button'
          onClick={() => setPreview(null)}
          className='rounded-full px-2.5 py-1 text-white/70 hover:bg-white/15'
        >
          Live
        </button>
      )}
    </div>
  );
};
