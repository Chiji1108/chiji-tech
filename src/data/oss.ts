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
      ja: "好きな見た目のカレンダーを組み立てられるSwiftUIライブラリです。無限スクロール、月表示と週表示、グレゴリオ暦以外の暦や週の開始曜日の変更に対応してます。",
      en: "A SwiftUI library for building a calendar that looks the way you want. It supports infinite scrolling, month and week views, and any calendar or first day of the week.",
    },
    tags: ["Swift", "SwiftUI", "Swift Package"],
  },
  {
    name: "Mofu Sync",
    role: "author",
    href: "https://github.com/Chiji1108/mofu-sync",
    summary: {
      ja: "Durable ObjectsのSQLiteと端末のSQLiteを同期する、ローカルファーストな同期レイヤーです。DrizzleやSQLiteData、Room、SeaORMをそのまま使える形を目指してます。いまは設計と仕様を書いている段階で、実装はこれからです。",
      en: "A local-first sync layer between the SQLite in a Cloudflare Durable Object and the SQLite on the device, meant to sit inside Drizzle, SQLiteData, Room or SeaORM. I am writing the design and the protocol now; nothing is implemented yet.",
    },
    tags: ["Local-First", "Durable Objects", "SQLite"],
  },
];
