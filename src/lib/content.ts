import type { NavItem } from './site';

export type WritingCategory = 'insights' | 'lab';

export interface WritingEntryData {
  title: string;
  description: string;
  category: WritingCategory;
  lang: 'id' | 'en';
  draft: boolean;
  publishedAt?: Date;
  updatedAt?: Date;
}

export interface WritingEntryLike {
  id: string;
  data: WritingEntryData;
}

/**
 * Returns only entries explicitly marked non-draft with a real publication date.
 * Prevents placeholder or undated articles from leaking into navigation, RSS, or lists.
 */
export function filterPublishedWriting<T extends WritingEntryLike>(entries: readonly T[]): T[] {
  return entries
    .filter((entry) => !entry.data.draft && entry.data.publishedAt instanceof Date)
    .sort((a, b) => {
      const timeA = a.data.publishedAt?.getTime() ?? 0;
      const timeB = b.data.publishedAt?.getTime() ?? 0;
      return timeB - timeA;
    });
}

export function hasPublishedWriting<T extends WritingEntryLike>(entries: readonly T[]): boolean {
  return filterPublishedWriting(entries).length > 0;
}

export function filterNavItems(items: readonly NavItem[], writingAvailable: boolean): NavItem[] {
  return items.filter((item) => !item.requiresWriting || writingAvailable);
}
