'use client';

import SectionTitle from './SectionTitle';
import { useNow, usePhase } from './InviteClock';
import { DAY } from '@/lib/invitePhase';
import { INVITE } from '@/lib/invite';

const LABELS = ['Days', 'Hours', 'Minutes', 'Seconds'];

const split = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
};

const blessing = INVITE.events.find((e) => e.id === 'blessing');
const reception = INVITE.events.find((e) => e.id === 'reception');

/**
 * Before the day, "Forever begins in", live to the blessing at 10:00 in Juba.
 * On the day it says what is under way; after it, it counts up from the vows.
 */
const Countdown = () => {
  const now = useNow();
  const phase = usePhase();
  const after = phase === 'after';
  const today = phase === 'blessing' || phase === 'reception';
  // Only the client knows the time; render placeholders until it does.
  const values = now === null ? null : split(after ? now - DAY.start : DAY.start - now);

  return (
    <section id='countdown' className='iv-sheet iv-paper-emerald px-6 pb-24'>
      <SectionTitle
        eyebrow={after ? 'Married' : today ? 'Today' : 'The countdown'}
        title={after ? 'Forever began' : today ? 'Forever begins' : 'Forever begins in'}
        tone='dark'
      />
      <div data-iv='rise' className='iv-rise mt-10' role='timer' aria-live='off'>
        {today ? (
          // Spans, not paragraphs: the site's global `p` rule would override the size.
          <span className='iv-serif block text-center text-xl italic leading-snug text-[var(--iv-ivory-dim)]'>
            {phase === 'blessing'
              ? `The blessing is under way at ${blessing?.venue}.`
              : `The reception is under way at ${reception?.venue}.`}
          </span>
        ) : (
          <>
            <div className='grid grid-cols-4 gap-3'>
              {LABELS.map((label, i) => {
                const value = values ? String(values[i]).padStart(2, '0') : '--';
                return (
                  <div key={label} className='flex flex-col items-center gap-3'>
                    <div className='iv-medal grid aspect-square w-full place-items-center overflow-hidden rounded-full'>
                      <span
                        key={value}
                        className='iv-serif iv-tick text-[1.85rem] font-light leading-none lining-nums tabular-nums'
                      >
                        {value}
                      </span>
                    </div>
                    <span className='iv-caps text-[8.5px] tracking-[0.22em] text-[var(--iv-ivory-dim)]'>{label}</span>
                  </div>
                );
              })}
            </div>
            {after && (
              <span className='iv-serif mt-8 block text-center text-lg italic text-[var(--iv-ivory-dim)]'>
                and counting, since {INVITE.date.long}
              </span>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default Countdown;
