import { getCollection, type CollectionEntry } from 'astro:content';
import { localizedPath, type Locale } from '@i18n/config';

export type JournalEntry = CollectionEntry<'journal'> | CollectionEntry<'journal-en'>;

/**
 * そのロケールで出す記事を新しい順に返す。
 * 英語版が無い記事は日本語版を出し、jaOnly で印を付ける（news と同じ方針）。
 */
export async function getJournal(lang: Locale): Promise<{ entry: JournalEntry; jaOnly: boolean }[]> {
  const ja = await getCollection('journal', ({ data }) => !data.draft);
  const en = lang === 'ja' ? [] : await getCollection('journal-en', ({ data }) => !data.draft);
  const enMap = new Map(en.map(e => [e.slug, e]));
  return ja
    .map(e => {
      const localized = enMap.get(e.slug);
      return { entry: (localized ?? e) as JournalEntry, jaOnly: lang !== 'ja' && !localized };
    })
    .sort((a, b) => b.entry.data.pubDate.getTime() - a.entry.data.pubDate.getTime());
}

export function journalPath(lang: Locale, slug: string): string {
  return localizedPath(lang, `/journal/${slug}/`);
}
