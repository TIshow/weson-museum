import { defineCollection, z } from 'astro:content';
import type { Locale } from '../i18n/config';

// ニュース記事のスキーマ
const newsSchema = z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.date(),
  updatedDate: z.date().optional(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
  ogImage: z.string().optional(),
});

const newsCollection = defineCollection({ type: 'content', schema: newsSchema });
const newsEnCollection = defineCollection({ type: 'content', schema: newsSchema });

// 展示のスキーマ
const exhibitionsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    artist: z.string(),
    startDate: z.date(),
    endDate: z.date().optional(),
    ongoing: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    coverImage: z.string().optional(),
    // 将来的に Three.js シーンを紐付けるためのフィールド
    sceneId: z.string().optional(),
  }),
});

// ------------------------------------------------------------
// 作家（ARTLINK ARTISTS）
// ------------------------------------------------------------

/**
 * 多言語テキスト。ja のみ必須で、未翻訳のロケールは ja にフォールバックする。
 *
 * `satisfies Record<Locale, ...>` により、src/i18n/config.ts の LOCALES に
 * 言語を足してここを更新し忘れると型エラーになる（`pnpm check` で検出）。
 */
const i18nShape = {
  ja: z.string(),
  en: z.string().optional(),
} satisfies Record<Locale, z.ZodType<string | undefined>>;

const i18nText = z.object(i18nShape);

/** 販売ステータス。価格を出すかどうかとは独立して持つ。 */
const availability = z.enum(['available', 'reserved', 'sold', 'not-for-sale', 'inquire']);

const workSchema = z.object({
  /** 作家内で一意な識別子。将来 CRM 側の作品IDと突き合わせる想定。 */
  id: z.string(),
  title: i18nText,
  year: z.string().optional(),
  /** 技法・素材（例: 油彩・キャンバス / Oil on canvas） */
  medium: i18nText.optional(),
  /** 表記そのまま（例: "910 × 727 mm"） */
  dimensions: z.string().optional(),
  image: z.string().optional(),
  availability: availability.default('inquire'),
  /** 円。公開したくない場合は priceOnRequest を使う。 */
  price: z.number().optional(),
  priceOnRequest: z.boolean().default(false),
  /** エディション表記（版画・写真など） */
  edition: z.string().optional(),
  /** 展示実績（ARTLINK 2025 / 天空美術館 など） */
  exhibitedAt: z.array(z.string()).default([]),
});

const artistsCollection = defineCollection({
  type: 'data',
  schema: z.object({
    name: i18nText,
    /** ふりがな。一覧の並び順に使う。 */
    nameReading: z.string().optional(),
    /** 明示的な並び順。小さいほど先。 */
    order: z.number().default(999),
    featured: z.boolean().default(false),
    /** 既定で非公開。実データを入れて確認してから false にする。 */
    draft: z.boolean().default(true),

    portrait: z.string().optional(),
    coverImage: z.string().optional(),

    /** 拠点（例: 東京 / Tokyo, Japan） */
    based: i18nText.optional(),
    birthYear: z.number().optional(),
    /** 分野・技法（例: 油彩、版画） */
    disciplines: z.array(i18nText).default([]),
    /** 所属団体（例: 春陽会） */
    affiliations: z.array(i18nText).default([]),

    /** 制作の背景。作家自身の言葉を想定。 */
    statement: i18nText.optional(),
    /** 経歴・プロフィール。 */
    bio: i18nText.optional(),

    exhibitionHistory: z
      .array(
        z.object({
          year: z.string(),
          title: i18nText,
          venue: i18nText.optional(),
          kind: z.enum(['solo', 'group', 'vr', 'award', 'other']).default('group'),
        })
      )
      .default([]),

    upcoming: z
      .array(
        z.object({
          title: i18nText,
          venue: i18nText.optional(),
          startDate: z.date().optional(),
          endDate: z.date().optional(),
          url: z.string().url().optional(),
          note: i18nText.optional(),
        })
      )
      .default([]),

    works: z.array(workSchema).default([]),

    links: z
      .object({
        website: z.string().url(),
        x: z.string().url(),
        instagram: z.string().url(),
        booth: z.string().url(),
        note: z.string().url(),
        youtube: z.string().url(),
        other: z.string().url(),
      })
      .partial()
      .default({}),

    /** VR空間での在廊に立てるか。WESON の差別化要因なので個別に持つ。 */
    vrResidency: z.boolean().default(false),
  }),
});

// ------------------------------------------------------------
// ARTLINK の開催回（1回 = 1ファイル、ファイル名が年 = URL）
// ------------------------------------------------------------

/**
 * 日付は JST の暦日として文字列で持つ。z.date() にすると YAML の日付が
 * UTC の 0 時として解釈され、ビルド環境によって日付がずれうるため。
 */
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'YYYY-MM-DD（JST）で書く');
const hhmm = z.string().regex(/^\d{2}:\d{2}$/, 'HH:MM（JST）で書く');

const artlinkCollection = defineCollection({
  type: 'data',
  schema: z.object({
    /** 会期全体（複数会場があるときは最初の初日〜最後の最終日） */
    startDate: isoDate,
    endDate: isoDate,
    format: z.enum(['vr', 'hybrid']).default('vr'),
    /** 回ごとの短い紹介。長い報告は news の記事を正とする */
    summary: i18nText.optional(),
    /** 写真（16:9）。トップの ARTLINK バナーと、キービジュアルが無い回のページ上部に使う */
    image: z.string().optional(),
    /**
     * キービジュアル（16:9、文字入りのポスター）。あれば回のページ上部に切り抜かずに出し、
     * SNS のシェア画像にも使う。文字が入っているのでバナーの背景には使わない
     */
    keyVisual: z.object({ src: z.string(), alt: i18nText }).optional(),
    /** 在廊の様子の写真。スケジュール欄に添える */
    talkPhoto: z.object({ src: z.string(), alt: i18nText }).optional(),

    venues: z
      .array(
        z.object({
          name: i18nText,
          kind: z.enum(['vr', 'physical']),
          /** 会場ごとに会期が違う場合だけ書く */
          startDate: isoDate.optional(),
          endDate: isoDate.optional(),
          hours: i18nText.optional(),
          /** VR 会場なら VRChat のワールド URL */
          url: z.string().url().optional(),
          /** VRChat のワールド検索に入れる語 */
          search: z.string().optional(),
        })
      )
      .min(1),

    admission: i18nText.optional(),
    organizer: i18nText.optional(),

    /** 作家在廊。label / note を省くと既定の「作家在廊・作品解説」の文言になる */
    talks: z
      .array(
        z.object({
          date: isoDate,
          start: hhmm,
          end: hhmm,
          label: i18nText.optional(),
          note: i18nText.optional(),
        })
      )
      .default([]),

    /** 50音順。読みが確認できていない名前は en を書かず原表記のままにする */
    artists: z
      .array(z.object({ name: i18nText, slug: z.string().optional() }))
      .default([]),
    /** 作家名の記録がない回の人数。artists があればそちらの件数を優先する */
    artistCount: z.number().int().positive().optional(),

    /** 開催告知・開催報告の news slug（news / news-en 共通）。存在しない slug はビルドで落とす */
    announcementSlug: z.string().optional(),
    reportSlug: z.string().optional(),

    /** 会期前の注意書きなど。会期が終わったら消す */
    notice: i18nText.optional(),
    draft: z.boolean().default(false),
  }),
});

// ------------------------------------------------------------
// Journal / 読みもの（作家インタビュー・事例・解説など、時間が経っても読まれる記事）
// ニュース（告知・報告）とは役割を分ける。ja / en は news と同じく別コレクションで、slug を揃える
// ------------------------------------------------------------
const journalSchema = z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.date(),
  updatedDate: z.date().optional(),
  category: z.enum(['interview', 'case', 'guide', 'essay']),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
  ogImage: z.string().optional(),
  /** 記事末尾に出す関連ページ。path はロケール非依存（例: '/artists/tomoya-uemura/'）、label はその記事の言語で書く */
  related: z.array(z.object({ path: z.string(), label: z.string() })).default([]),
});

const journalCollection = defineCollection({ type: 'content', schema: journalSchema });
const journalEnCollection = defineCollection({ type: 'content', schema: journalSchema });

export const collections = {
  news: newsCollection,
  'news-en': newsEnCollection,
  exhibitions: exhibitionsCollection,
  artists: artistsCollection,
  artlink: artlinkCollection,
  journal: journalCollection,
  'journal-en': journalEnCollection,
};
