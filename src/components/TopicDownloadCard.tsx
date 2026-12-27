import type { TopicDownload } from "@/lib/topic-entries";

/** 解説記事に添える PDF 資料のダウンロード枠 */
export function TopicDownloadCard({ download }: { download: TopicDownload }) {
  return (
    <aside
      aria-label="ダウンロード資料"
      className="my-8 max-w-[720px] rounded-xl border border-wakakusa/35 bg-white px-5 py-5 shadow-sm print:hidden"
    >
      <p className="font-serif text-lg font-semibold text-text-primary">
        {download.title}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
        {download.description}
      </p>
      <a
        href={download.href}
        download
        className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-wakakusa-dark px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-wakakusa-deep"
      >
        資料をダウンロードする
      </a>
      <p className="mt-2 text-xs text-text-muted">{download.fileInfo}</p>
    </aside>
  );
}
