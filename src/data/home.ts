import type { OssProject } from "@/data/oss";
import { type Locale, newTab } from "@/i18n";

interface Work {
  badge: string;
  cta?: { href: string; label: string };
  description: string;
  tags?: string[];
  title: string;
}

interface Home {
  appsTitle: string;
  articlesTitle: string;
  // The line and the mail link under the work cards.
  contact: { lead: string; subject: string };
  // The heading of the second, less committed group under `lovesTitle`.
  crushesTitle: string;
  description: string;
  details: string;
  imageAlt: (app: string) => string;
  intro: string[];
  legal: string;
  lovesTitle: string;
  newTab: string;
  ossRoles: Record<OssProject["role"], string>;
  ossTitle: string;
  // The link to the page in the other language.
  other: { href: string; label: string };
  repoLabel: (app: string) => string;
  works: Work[];
  worksTitle: string;
}

const tags = [
  "Next.js",
  "TanStack Start",
  "Astro",
  "Svelte",
  "EmDash",
  "Hono",
  "NestJS",
  "Drizzle",
  "Prisma",
  "Convex",
  "Local-First",
  "Clerk",
  "Vercel",
  "Cloudflare",
  "Durable Objects",
  "Google Cloud",
  "Kubernetes",
  "Expo",
  "SwiftUI",
  "Jetpack Compose",
  "Tauri",
  "Rust",
];

// Where each language's home page lives, for the links between them.
export const homePaths: Record<Locale, string> = { ja: "/", en: "/en" };

export const home: Record<Locale, Home> = {
  ja: {
    description:
      "身近な人の悩みを解決するサービス開発が生き甲斐のソフトウェアエンジニア",
    intro: [
      "身近な人の悩みを解決するサービス開発が生き甲斐です。",
      "昔からモノづくりが好きで、それに関連した技術を学ぶこともラブです。",
      "開発以外の趣味はサウナとドライブとシェアラウンジです。",
    ],
    other: { href: homePaths.en, label: "English" },
    appsTitle: "個人開発",
    ossTitle: "OSS",
    ossRoles: { author: "作者", contributor: "コントリビューター" },
    lovesTitle: "In ❤️ with",
    crushesTitle: "Crushing on",
    articlesTitle: "記事",
    worksTitle: "CHIJI TECH 事業",
    details: "詳細を見る",
    imageAlt: (app) => `${app}の紹介画像`,
    repoLabel: (app) => `${app}のGitHubリポジトリ`,
    legal: "特定商取引法に基づく表記",
    contact: {
      lead: "お仕事のご相談はメールでお送りください。",
      subject: "お仕事のご相談",
    },
    newTab: newTab.ja,
    works: [
      {
        title: "ソフトウェア開発",
        badge: "本業",
        description:
          "学生の頃から趣味がソフトウェアサービス開発だったので、そのままお仕事になりました。フルスタックエンジニアという形で、新規事業のゼロイチが得意です。たとえば、EV充電サービスのバックエンドや、AIが電話対応するサービスの管理画面を作ってきました。個人開発からチーム開発、Webフロントエンド、モバイル、デスクトップ、バックエンド、インフラは勿論、要件定義からDB設計、リファクタリング、エンジニア採用、App Storeの広告運用まで何でもやってきました。でもやっぱり一番好きなのは、最新の技術を使ってみんなで気持ちよく開発することです。推しワードはless is moreとdeveloper experienceです。",
        tags,
      },
      {
        title: "業務アプリ開発",
        badge: "副業",
        description:
          "ITの担当者がいない小さな事業者さん向けに、紙やExcelでやっている業務をアプリに置き換えてます。Web、スマホ、パソコン用のどれにするかは、使う場面に合わせて決めます。まず現場の方に今のやり方と困りごとを聞いて、早めに動くデモを作り、実際に触ってもらいながら決めていきます。たとえば、お客さんごとに形式が違うExcelを申請ソフト用のCSVに整える作業は、手作業で30分かかっていたものが10分になりました。公開後も、届いた要望をもとに改善を続けてます。",
      },
      {
        title: "ホームページ制作",
        badge: "副業",
        description:
          "お知らせなどをお客さん自身で更新できる、小規模から中規模までのホームページ制作をしてます。更新の仕組みには、開発にも参加しているオープンソースのCMS「EmDash」を使ってます。制作に付随するヒアリングから内容の提案など諸々全てやります。それだけでなくホームページに関連して、アクセス動画の制作や地図制作、はたまたイメージソングの音楽制作など何でもしてます。医療関係の方が多いです。",
        cta: { label: "詳細を見る", href: "/hp" },
      },
      {
        title: "IT何でも屋",
        badge: "非営利",
        description:
          "ITに疎いから自分では出来ないけど、業者に頼むほどでもないな…っていう方々向けに、簡単なDX導入や、ITに関する何でも屋さんをしてます。ドメイン、メールアドレスの取得から、パソコン自体のお掃除やパーツ交換、ソフトのアップデートから新ソフトの使い方のレクチャー、MiniDVテープやVHSテープのダビングなど何でもやります。家族経営の方が多いです。",
      },
    ],
  },
  en: {
    description:
      "A software engineer who lives for building services that solve problems for the people close by",
    intro: [
      "Building services that solve problems for the people around me is what I live for.",
      "I have always loved making things, and I love learning the technology behind them too.",
      "Outside of development, my hobbies are saunas, driving and TSUTAYA SHARE LOUNGE.",
    ],
    other: { href: homePaths.ja, label: "日本語" },
    appsTitle: "Personal projects",
    ossTitle: "Open source",
    ossRoles: { author: "Author", contributor: "Contributor" },
    lovesTitle: "In ❤️ with",
    crushesTitle: "Crushing on",
    articlesTitle: "Articles (Japanese)",
    worksTitle: "What I do as CHIJI TECH",
    details: "View details",
    imageAlt: (app) => `${app} preview image`,
    repoLabel: (app) => `${app} on GitHub`,
    legal: "Legal notice (Japanese)",
    contact: {
      lead: "To talk about work, send me an email.",
      subject: "Work inquiry",
    },
    newTab: newTab.en,
    works: [
      {
        title: "Software development",
        badge: "Main work",
        description:
          "Building software services was my hobby as a student, and it simply became my job. I work as a full-stack engineer and am at my best taking a new product from zero to one. For example, I have built the backend of an EV charging service and the admin console of a service where AI answers the phone. I have done a bit of everything, from solo projects to team projects, across web front end, mobile, desktop, back end and infrastructure, and from requirements and database design through refactoring to hiring engineers and running ads on the App Store. What I love most, though, is building with the latest technology in a way that feels good for the whole team. My favorite phrases are “less is more” and “developer experience.”",
        tags,
      },
      {
        title: "Business apps",
        badge: "Side work",
        description:
          "For small businesses with no IT staff, I replace work done on paper or in Excel with an app. Whether it runs on the web, a phone or a desktop depends on where it will be used. I start by asking the people who do the work how they do it today and what gets in their way, then build a working demo early, so that we decide while they try it. In one case, reformatting Excel files whose layout differs per customer into the CSV their filing software imports took 30 minutes by hand, and now takes 10. After release I keep improving the app from the requests that come in.",
      },
      {
        title: "Website production",
        badge: "Side work",
        description:
          "I build small to mid-sized websites that clients can update themselves, for example to post news. The updating runs on EmDash, an open source CMS that I also contribute to. I handle everything that comes with a site, from the first interview to proposing the content. I also take on whatever a site needs around it: directions videos, maps, even a theme song. Many of my clients work in healthcare.",
        cta: { label: "View details (Japanese)", href: "/hp" },
      },
      {
        title: "IT handyman",
        badge: "Non-profit",
        description:
          "This is for people who are not comfortable enough with IT to do it themselves, but for whom hiring a company would be too much. I help them bring in simple digital tools and do IT odd jobs of every kind: getting a domain or an email address, cleaning a PC or swapping its parts, updating software, showing how to use a new app, copying MiniDV and VHS tapes, and so on. Many of my clients are family-run businesses.",
      },
    ],
  },
};
