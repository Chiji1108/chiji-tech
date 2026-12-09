import type { Locale } from "@/i18n";

export interface OssProject {
  href: string;
  name: string;
  // Whether the project is mine or one I send pull requests to.
  role: "author" | "contributor";
  summary: Record<Locale, string>;
  tags: string[];
}

export const ossProjects: OssProject[] = [
  {
    name: "EmDash",
    role: "contributor",
    // The merged pull requests, which show the contribution better than the repository's front page.
    href: "https://github.com/emdash-cms/emdash/pulls?q=is%3Apr+author%3AChiji1108+is%3Amerged",
    summary: {
      ja: "AstroベースのフルスタックなTypeScript製CMSです。管理画面の日本語訳や、フォームプラグインとAPIクライアントの修正で貢献してます。",
      en: "A full-stack TypeScript CMS based on Astro. I have contributed the Japanese translation of its admin screens, and fixes to its forms plugin and API client.",
    },
    tags: ["TypeScript", "Astro", "i18n"],
  },
  {
    name: "emdash-plugin-cloudflare-analytics",
    role: "author",
    href: "https://github.com/Chiji1108/emdash-plugin-cloudflare-analytics",
    summary: {
      ja: "Cloudflare Web AnalyticsのアクセスデータをEmDashの管理画面で見られるようにするプラグインです。cronも同期も要らず、Workers Freeで動きます。",
      en: "A plugin that shows a site's Cloudflare Web Analytics in the EmDash admin. It needs no cron or sync, and runs on Workers Free.",
    },
    tags: ["TypeScript", "EmDash", "Cloudflare"],
  },
  {
    name: "swiftui-calendar",
    role: "author",
    href: "https://github.com/Chiji1108/swiftui-calendar",
    summary: {
      ja: "素のSwiftUIだけで作った、好きな見た目のカレンダーを組み立てられるライブラリです。無限スクロール、月表示と週表示、グレゴリオ暦以外の暦や週の開始曜日の変更に対応してます。",
      en: "A calendar library made of plain SwiftUI, where every cell is your own view. It supports infinite scrolling, month and week views, and any calendar or first day of the week.",
    },
    tags: ["Swift", "SwiftUI", "Swift Package"],
  },
];
