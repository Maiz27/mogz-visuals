'use client';

import SectionTitle from './SectionTitle';
import OrderOfService from './OrderOfService';
import { useInviteClock } from './InviteClock';
import { INVITE } from '@/lib/invite';

/**
 * The programme as a gold timeline that draws down as it scrolls. On the day,
 * the event under way is marked. The blessing opens its order of service once
 * the card is `ready` (open).
 */
const TheDaySection = ({ ready }: { ready: boolean }) => {
  const { phase } = useInviteClock();

  return (
    <section id='day' className='iv-sheet iv-paper-green px-6 pb-24'>
      <SectionTitle eyebrow='The order of the day' title='The Day' tone='dark' />

      <div className='relative mx-auto mt-12 max-w-xs'>
        <span
          data-iv='timeline-line'
          className='absolute bottom-8 left-[5.25rem] top-2 w-px origin-top bg-[#c5a15b]/70'
        />
        {INVITE.events.map((event) => {
          const now = event.id === phase;
          return (
            <div
              key={event.id}
              data-iv='rise'
              className='iv-rise relative grid grid-cols-[4.5rem_1fr] gap-6 pb-10 last:pb-0'
            >
              <span className='iv-caps pt-2.5 text-right text-[10px] text-[var(--iv-gold-light)]'>
                {now ? 'Now' : event.time}
              </span>
              <div className='relative'>
                <span
                  className={`absolute -left-[calc(0.75rem+4.5px)] top-3 size-2.5 rounded-full border border-[#c5a15b] ${
                    now ? 'bg-[#c5a15b] shadow-[0_0_0_4px_rgb(197_161_91/0.25)]' : 'bg-[var(--iv-green)]'
                  }`}
                />
                <h3 className='iv-serif text-[1.6rem] leading-tight'>{event.label}</h3>
                <span className='iv-serif block italic text-[var(--iv-ivory-dim)]'>{event.venue}</span>
                {event.id === 'blessing' && <OrderOfService ready={ready} />}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default TheDaySection;
