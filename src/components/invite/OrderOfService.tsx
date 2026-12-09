'use client';

import { useCallback, useEffect, useRef, type MouseEvent, type SyntheticEvent } from 'react';
import { HYMNS, type Hymn, type HymnLine } from '@/lib/hymns';

// Opens the sheet on arrival, so ushers can share it as a link on the day.
const HASH = '#hymns';

const Times = ({ n }: { n: number }) => (
  <span dir='ltr' className='iv-times'>
    ×{n}
  </span>
);

const Line = ({ line }: { line: HymnLine }) =>
  typeof line === 'string' ? (
    <p>{line}</p>
  ) : (
    <p>
      {line.text}
      {line.echo && (
        <>
          {' '}({line.echo.text} <Times n={line.echo.times} />)
        </>
      )}{' '}
      <Times n={line.times} />
    </p>
  );

const Lyrics = ({ hymn }: { hymn: Hymn }) => (
  <div className='flex flex-col gap-6 px-2 pb-8 pt-2'>
    {hymn.stanzas.map((stanza, i) => {
      const lang = stanza.lang ?? hymn.lang;
      return (
        <div
          key={i}
          lang={lang}
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
          className={lang === 'ar' ? 'iv-arabic iv-lyrics' : 'iv-lyrics'}
        >
          {stanza.label && <span className='iv-stanza-label'>{stanza.label}</span>}
          {stanza.lines.map((line, j) => (
            <Line key={j} line={line} />
          ))}
          {stanza.times && (
            <span className='iv-stanza-times'>
              <Times n={stanza.times} />
            </span>
          )}
        </div>
      );
    })}
  </div>
);

/**
 * The hymns sung at the blessing, in a sheet over the invitation: each moment
 * of the service opens to its words, one at a time.
 */
const OrderOfService = ({ ready }: { ready: boolean }) => {
  const dialog = useRef<HTMLDialogElement>(null);

  const show = useCallback(() => {
    const el = dialog.current;
    if (el && !el.open) el.showModal();
  }, []);

  // The card has to be open first: until then everything under the cover is inert.
  useEffect(() => {
    if (!ready) return;
    if (location.hash === HASH) show();
    const onHash = () => location.hash === HASH && show();
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [ready, show]);

  const onClose = () => {
    if (location.hash === HASH) history.replaceState(null, '', location.pathname + location.search);
  };

  // A tap on the shade around the sheet closes it.
  const onBackdrop = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) e.currentTarget.close();
  };

  // Opening one hymn closes the last; lift the new one to the top of the sheet.
  const onToggle = (e: SyntheticEvent<HTMLDetailsElement>) => {
    const details = e.currentTarget;
    if (details.open) details.querySelector('summary')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };

  return (
    <>
      <button
        type='button'
        onClick={show}
        aria-haspopup='dialog'
        className='iv-caps mt-3 inline-flex items-center gap-2 whitespace-nowrap border-b border-[#c5a15b]/60 pb-1 text-[10px] text-[var(--iv-gold-light)] outline-none focus-visible:ring-1 focus-visible:ring-[#c5a15b]'
      >
        Order of service
        <span aria-hidden='true'>→</span>
      </button>

      <dialog
        ref={dialog}
        onClose={onClose}
        onClick={onBackdrop}
        aria-labelledby='iv-hymns-title'
        className='iv-hymns iv-card-ivory'
      >
          <header className='relative shrink-0 border-b border-[#c5a15b]/40 px-6 pb-4 pt-6 text-center'>
            <span className='iv-caps block text-[10px] text-[var(--iv-gold-ink)]'>
              All Saints Cathedral · 10:00 AM
            </span>
            <h2 id='iv-hymns-title' className='iv-script iv-gold-deep mt-1 text-[2.4rem] leading-[1.2]'>
              Order of Service
            </h2>
            <form method='dialog'>
              <button
                aria-label='Close'
                className='absolute right-3 top-3 flex size-10 items-center justify-center rounded-full text-[var(--iv-ink-soft)] outline-none hover:text-[var(--iv-burgundy)] focus-visible:ring-1 focus-visible:ring-[#c5a15b]'
              >
                <svg viewBox='0 0 24 24' className='size-5' fill='none' stroke='currentColor' strokeWidth='1.4' aria-hidden='true'>
                  <path d='M6 6l12 12M18 6L6 18' strokeLinecap='round' />
                </svg>
              </button>
            </form>
          </header>

          <ol className='overflow-y-auto overscroll-contain px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]'>
            {HYMNS.map((hymn, i) => (
              <li key={hymn.id} className='border-b border-[#c5a15b]/30 last:border-b-0'>
                <details name='iv-hymn' onToggle={onToggle} className='iv-hymn group'>
                  <summary className='flex scroll-mt-2 items-center gap-4 py-4 outline-none focus-visible:bg-[#c5a15b]/10'>
                    <span className='iv-serif w-6 shrink-0 text-center text-xl text-[var(--iv-gold-ink)]'>{i + 1}</span>
                    <span className='flex min-w-0 flex-1 flex-col text-left'>
                      <span className='iv-caps text-[10px] text-[var(--iv-burgundy)]'>{hymn.moment}</span>
                      {hymn.title && (
                        <span
                          lang={hymn.lang}
                          dir={hymn.lang === 'ar' ? 'rtl' : 'ltr'}
                          className={`text-[1.2rem] leading-snug ${hymn.lang === 'ar' ? 'iv-arabic text-left text-[1.05rem]' : 'iv-serif italic'}`}
                        >
                          {hymn.title}
                        </span>
                      )}
                    </span>
                    <svg
                      viewBox='0 0 24 24'
                      className='size-4 shrink-0 text-[var(--iv-gold-ink)] transition-transform duration-300 group-open:rotate-180'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='1.4'
                      aria-hidden='true'
                    >
                      <path d='M6 9l6 6 6-6' strokeLinecap='round' strokeLinejoin='round' />
                    </svg>
                  </summary>
                  <Lyrics hymn={hymn} />
                </details>
              </li>
            ))}
          </ol>
      </dialog>
    </>
  );
};

export default OrderOfService;
