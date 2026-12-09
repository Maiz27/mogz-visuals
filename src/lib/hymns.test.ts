import { describe, expect, it } from 'vitest';
import { HYMNS, type HymnLine } from './hymns';

const text = (line: HymnLine) =>
  typeof line === 'string' ? line : [line.text, line.echo?.text].filter(Boolean).join(' ');

describe('HYMNS', () => {
  it('keeps the booklet order', () => {
    expect(HYMNS.map((h) => h.id)).toEqual([
      'groom',
      'bride',
      'praises',
      'signing',
      'special',
      'offertory',
      'communion',
      'recessional',
    ]);
  });

  it('has unique ids and no empty stanzas', () => {
    expect(new Set(HYMNS.map((h) => h.id)).size).toBe(HYMNS.length);
    for (const hymn of HYMNS) {
      expect(hymn.stanzas.length).toBeGreaterThan(0);
      for (const stanza of hymn.stanzas) expect(stanza.lines.length).toBeGreaterThan(0);
    }
  });

  // Repeat counts are rendered from `times`; a "(2)" left in the text would show twice.
  it('never writes a trailing repeat count into the text', () => {
    for (const hymn of HYMNS)
      for (const stanza of hymn.stanzas)
        for (const line of stanza.lines) expect(text(line)).not.toMatch(/\(\s*[0-9٠-٩]+\s*\)\s*$/);
  });

  it('never writes a ×N repeat into the text', () => {
    for (const hymn of HYMNS)
      for (const stanza of hymn.stanzas)
        for (const line of stanza.lines) expect(text(line)).not.toMatch(/[×x]\s*[0-9٠-٩]/);
  });

  it('only repeats more than once', () => {
    for (const hymn of HYMNS)
      for (const stanza of hymn.stanzas) {
        if (stanza.times !== undefined) expect(stanza.times).toBeGreaterThan(1);
        for (const line of stanza.lines)
          if (typeof line !== 'string') {
            expect(line.times).toBeGreaterThan(1);
            if (line.echo) expect(line.echo.times).toBeGreaterThan(1);
          }
      }
  });
});
