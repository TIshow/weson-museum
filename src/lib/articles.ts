import { getCollection, type CollectionEntry } from 'astro:content';
import { localizedPath, type Locale } from '@i18n/config';

/**
 * ニュースと読みもの（Journal）の記事を、ロケールに合わせて取り出す。
 * どちらも ja / en を別コレクションに同じ slug で置き、英語版が無い記事は日本語版を出す。
 */
export type ArticleKind = 'news' | 'journal';
export type Article =
  | CollectionEntry<'news'>
  | CollectionEntry<'news-en'>
  | CollectionEntry<'journal'>
  | CollectionEntry<'journal-en'>;

const COLLECTIONS = {
  news: { ja: 'news', en: 'news-en' },
  journal: { ja: 'journal', en: 'journal-en' },
} as const;

/** 公開中の記事を新しい順に返す。jaOnly は「英語ページだが日本語版を出している」印。 */
export async function getArticles(kind: ArticleKind, lang: Locale): Promise<{ entry: Article; jaOnly: boolean }[]> {
  const ja = (await getCollection(COLLECTIONS[kind].ja, ({ data }) => !data.draft)) as Article[];
  const en =
    lang === 'ja' ? [] : ((await getCollection(COLLECTIONS[kind].en, ({ data }) => !data.draft)) as Article[]);
  const enMap = new Map(en.map(e => [e.slug, e]));
  return ja
    .map(e => {
      const localized = enMap.get(e.slug);
      return { entry: localized ?? e, jaOnly: lang !== 'ja' && !localized };
    })
    .sort((a, b) => b.entry.data.pubDate.getTime() - a.entry.data.pubDate.getTime());
}

export function articlePath(kind: ArticleKind, lang: Locale, slug: string): string {
  return localizedPath(lang, `/${kind}/${slug}/`);
}
