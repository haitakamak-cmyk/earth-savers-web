/** お知らせ記事データ */
export type NewsCategory = "重要" | "活動報告" | "イベント" | "メディア掲載";

export type NewsEntry = {
  id: string;
  /** YYYY-MM-DD */
  date: string;
  category: NewsCategory;
  title: string;
  /** 外部URL or 内部パス。未指定の場合はタイトルのみ表示 */
  href?: string;
  /** 一覧に表示するリード文（省略可） */
  lead?: string;
  /** href が外部リンクの場合 true */
  external?: boolean;
};

export const newsEntries: NewsEntry[] = [
  {
    id: "wind-power-community-risks-2026-12",
    date: "2026-12-28",
    category: "活動報告",
    title: "「風力発電と地域」サマリーと資料PDFを公開しました",
    href: "/learn/topics/wind-power-community-risks",
    lead: "地域で話し合う前に知っておきたい7つのリスクと、確かめたいことをまとめました。くわしい資料もダウンロードできます。",
  },
  {
    id: "toyama-kansui-park-benten-2026-09",
    date: "2026-09-14",
    category: "活動報告",
    title: "地元企業の協賛で、富岩運河環水公園の水環境保全へ",
    href: "https://prtimes.jp/main/html/rd/p/000000004.000181844.html",
    lead: "富山生態系復活プロジェクトが始動します。ナノバブル発生器「BENTEN B-369」を9月16日に設置予定です。",
    external: true,
  },
  {
    id: "policy-farmland-food-water-resilience-2026-08",
    date: "2026-08-22",
    category: "重要",
    title: "政策提言「土と水は、誰が引き継ぐのか」を公開しました",
    href: "/policy/farmland-food-water-resilience",
    lead: "農地を食・水・生態系・防災の国土インフラとして捉え直し、公共機能への対価を求める提言です。",
  },
  {
    id: "aki-fuyu-vegetable-seeds-2026-08",
    date: "2026-08-08",
    category: "活動報告",
    title: "秋冬野菜 ばら撒くっ種 発送！",
    href: "https://www.facebook.com/groups/812053983073907/?multi_permalinks=2119122945700331",
    external: true,
  },
  {
    id: "official-site-open-2026-07-31",
    date: "2026-07-31",
    category: "重要",
    title: "公式サイトをオープンしました",
    href: "https://prtimes.jp/main/html/rd/p/000000002.000181844.html",
    external: true,
  },
  {
    id: "crowdfunding-next-goal-2026-05",
    date: "2026-05-31",
    category: "活動報告",
    title: "クラウドファンディング ネクストゴール達成！",
    href: "https://for-good.net/project/1003493",
    external: true,
  },
  {
    id: "corporate-registration-2026-05",
    date: "2026-05-15",
    category: "重要",
    title: "一般財団法人 地球防衛群 法人登記完了！",
    href: "/about",
  },
];

/** 日付の降順でソートしたエントリを返す */
export function getSortedNewsEntries(): NewsEntry[] {
  return [...newsEntries].sort((a, b) => b.date.localeCompare(a.date));
}

/** 表示用 YYYY.M.D（先頭ゼロなし） */
export function formatNewsDate(dateStr: string): string {
  const [y, m, d] = dateStr.split("-");
  if (!y || !m || !d) return dateStr;
  return `${y}.${Number(m)}.${Number(d)}`;
}
