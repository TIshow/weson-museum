import type { I18nText } from '@i18n/config';

/**
 * Services（一緒にできること）ページの中身。
 *
 * - 書くのは、すでに実際にやっていること・提供できることだけ
 * - 作品販売の代行や価格は、参加作家の了承が取れるまで書かない（issue #20）
 * - 実績の数字は公開済みのものだけ。ARTLINK の回数とメディア掲載数はページ側でデータから数える
 */

export interface Offering {
  title: I18nText;
  body: I18nText;
  points: I18nText[];
  /** 実例として示すページ（ロケール非依存のパス） */
  example?: { label: I18nText; path: string };
}

export const offerings: Offering[] = [
  {
    title: { ja: 'VR 展覧会の共同開催', en: 'Co-hosting VR exhibitions' },
    body: {
      ja: '団体展・グループ展を、VRChat 上の会場で開催します。会場の設計から作品の展示、作家在廊イベントの運営まで一緒に進めます。',
      en: 'We hold association and group exhibitions in a venue on VRChat, working together from venue design and hanging the works to running artist talks.',
    },
    points: [
      { ja: '会場の設計と作品の展示', en: 'Venue design and display of works' },
      { ja: '作家在廊イベントの企画・運営', en: 'Planning and running artist talks' },
      { ja: '告知と開催報告の発信', en: 'Announcements and exhibition reports' },
    ],
    example: { label: { ja: 'ARTLINK 2026', en: 'ARTLINK 2026' }, path: '/artlink/2026/' },
  },
  {
    title: { ja: 'リアル展示との同時開催', en: 'Hybrid shows with a physical venue' },
    body: {
      ja: 'ギャラリーや会場での展覧会と並行して、VR 会場を開きます。遠方や海外の方も、同じ作品を同じ会期に見られるようになります。',
      en: 'Alongside an exhibition at a gallery or venue, we open a VR venue, so people far away or abroad can see the same works during the same run.',
    },
    points: [
      { ja: 'リアル会場と同じ作品を VR 会場にも展示', en: 'The same works shown in the VR venue' },
      { ja: '両方の会場から作品と作家につながる導線', en: 'Paths from both venues to the works and artists' },
    ],
    example: { label: { ja: 'ARTLINK 2024（東京・飯田橋と同時開催）', en: 'ARTLINK 2024 (with a gallery in Iidabashi, Tokyo)' }, path: '/artlink/2024/' },
  },
  {
    title: { ja: '作品と活動の記録', en: 'Documenting works and activities' },
    body: {
      ja: '作品をデジタル化して VR 空間に展示し、展覧会の記録として残します。会期が終わったあとも、作品に出会える場所が残ります。',
      en: 'We digitize works, display them in VR, and keep a record of the exhibition, so there is still a place to encounter the work after the run ends.',
    },
    points: [
      { ja: '作品のデジタル化と VR 空間での展示', en: 'Digitizing works and displaying them in VR' },
      { ja: '開催回ごとの記録ページ', en: 'A record page for each exhibition' },
    ],
  },
  {
    title: { ja: '作家の紹介と英語での発信', en: 'Introducing artists, in English too' },
    body: {
      ja: '作家ページ・紹介記事・英語での紹介文を通じて、作家の活動を継続して届けます。',
      en: 'Through artist pages, articles, and introductions in English, we keep presenting each artist’s work over time.',
    },
    points: [
      { ja: 'プロフィールと作品をまとめた作家ページ', en: 'Artist pages with profile and works' },
      { ja: 'インタビュー・紹介記事', en: 'Interviews and feature articles' },
      { ja: '英語での紹介文', en: 'Introductions in English' },
    ],
    example: { label: { ja: '参加作家', en: 'Artists' }, path: '/artists/' },
  },
  {
    title: { ja: '国際交流・共同企画', en: 'International exchange and joint projects' },
    body: {
      ja: 'パラオ共和国をはじめ、海外の文化機関や作家との共同展示を進めています。作品の輸送や現地設営を伴わずに、国境を越えた展示ができます。',
      en: 'We are developing joint exhibitions with cultural institutions and artists abroad, starting with the Republic of Palau — exhibitions across borders without shipping works or installing on site.',
    },
    points: [
      { ja: '海外の文化機関・作家との共同展示', en: 'Joint exhibitions with institutions and artists abroad' },
      { ja: '文化資料のデジタル記録', en: 'Digital records of cultural materials' },
    ],
    example: { label: { ja: 'パラオ訪問の報告', en: 'Report on our visit to Palau' }, path: '/news/palau-visit-2026/' },
  },
  {
    title: { ja: '協賛・コラボレーション', en: 'Sponsorship and collaboration' },
    body: {
      ja: '企業・施設・文化団体との協賛や共同企画のご相談を受け付けています。',
      en: 'We welcome inquiries about sponsorship and joint projects from companies, venues, and cultural organizations.',
    },
    points: [],
  },
];

export interface RecordItem {
  value: string;
  label: I18nText;
}

/** 公開済みの数字だけを載せる（出典: 開催報告・寄稿記事・常設展示ページ） */
export const fixedRecords: RecordItem[] = [
  { value: '2021', label: { ja: 'VRChat 上に常設美術館を開館', en: 'Permanent museum opened on VRChat' } },
  { value: '4', label: { ja: '常設館（天空・森・パラオ・雨降る）', en: 'Permanent galleries (Sky, Forest, Palau, Rain)' } },
  { value: '15,000+', label: { ja: '在廊ツアーの累計参加者（毎週土曜）', en: 'Cumulative gallery-tour participants (every Saturday)' } },
  { value: '1,000+', label: { ja: 'ARTLINK 2026 の来場者', en: 'Visitors to ARTLINK 2026' } },
];

export const partnersNote: I18nText = {
  ja: 'パラオ美術館は在パラオ日本大使館の後援を受けています。2026年5月にはパラオを訪問し、ベラウ国立博物館や現地の作家と交流しました。2023年には、アメリカ・イリノイ大学の学生と教員が VR 展示に参加しています。',
  en: 'The Palau Museum is supported by the Embassy of Japan in Palau. In May 2026 we visited Palau and met with the Belau National Museum and local artists. In 2023, students and faculty of the University of Illinois took part in a VR exhibition.',
};

export const processSteps: { title: I18nText; body: I18nText }[] = [
  { title: { ja: 'お問い合わせ', en: 'Inquiry' }, body: { ja: 'フォームからご連絡ください。', en: 'Contact us through the form.' } },
  { title: { ja: 'お打ち合わせ', en: 'Meeting' }, body: { ja: '目的・規模・時期をうかがいます。オンラインや VRChat 内でも可能です。', en: 'We ask about the purpose, scale, and timing — online or inside VRChat.' } },
  { title: { ja: '企画・準備', en: 'Planning' }, body: { ja: '会場・展示内容・在廊イベントを決め、作品を準備します。', en: 'We decide the venue, works, and talks, and prepare the works.' } },
  { title: { ja: '開催', en: 'Exhibition' }, body: { ja: '会期中の運営と在廊イベントを行います。', en: 'We run the exhibition and the artist talks.' } },
  { title: { ja: '記録・報告', en: 'Record and report' }, body: { ja: '開催の記録と報告を公開します。', en: 'We publish the record and report of the exhibition.' } },
];
