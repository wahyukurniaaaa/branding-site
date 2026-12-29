import { describe, expect, test } from 'bun:test';
import {
  filterNavItems,
  filterPublishedWriting,
  hasPublishedWriting,
  type WritingEntryLike,
} from '../../src/lib/content';
import { NAV_ID } from '../../src/lib/site';

const sampleEntries: WritingEntryLike[] = [
  {
    id: 'draft-note',
    data: {
      title: 'Draf catatan n8n pribadi',
      description: 'Masih berupa draf internal sebelum data sintetis siap.',
      category: 'lab',
      lang: 'id',
      draft: true,
    },
  },
  {
    id: 'published-older',
    data: {
      title: 'Mengapa saya memilih MQTT',
      description: 'Pertimbangan teknis sinkronisasi antarserver.',
      category: 'insights',
      lang: 'id',
      draft: false,
      publishedAt: new Date('2026-01-10'),
    },
  },
  {
    id: 'published-newer',
    data: {
      title: 'Aturan bisnis yang belum final',
      description: 'Cara membagi tugas saat alur bisnis masih berubah.',
      category: 'insights',
      lang: 'id',
      draft: false,
      publishedAt: new Date('2026-02-15'),
    },
  },
];

describe('Writing draft gating & sorting', () => {
  test('filters out draft entries and sorts published entries newest first', () => {
    const result = filterPublishedWriting(sampleEntries);
    expect(result.map((e) => e.id)).toEqual(['published-newer', 'published-older']);
  });

  test('returns false when only drafts exist', () => {
    expect(hasPublishedWriting([sampleEntries[0]])).toBe(false);
    expect(hasPublishedWriting([])).toBe(false);
  });

  test('returns true when at least one dated non-draft entry exists', () => {
    expect(hasPublishedWriting(sampleEntries)).toBe(true);
  });

  test('hides Tulisan nav item when no published writing exists', () => {
    const navHidden = filterNavItems(NAV_ID, false);
    const navVisible = filterNavItems(NAV_ID, true);
    expect(navHidden.some((item) => item.href === '/blog/')).toBe(false);
    expect(navVisible.some((item) => item.href === '/blog/')).toBe(true);
  });
});
