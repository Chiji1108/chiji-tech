export interface Article {
  emoji: string;
  href: string;
  // Where the article is published.
  site: string;
  // Articles are written in Japanese, so the title is not translated.
  title: string;
  year: number;
}

export const articles: Article[] = [
  {
    title: "今年俺を一番幸せにしたDX最高な奴ら10選",
    emoji: "🏆",
    href: "https://zenn.dev/chiji/articles/a8eaa9ed1d042c",
    site: "Zenn",
    year: 2025,
  },
  {
    title: "Codexを使うあなたへ。おすすめ設定&MCP集",
    emoji: "😎",
    href: "https://zenn.dev/chiji/articles/57cb52773391ab",
    site: "Zenn",
    year: 2025,
  },
  {
    title: "Reactにおけるスタイリング手法まとめ",
    emoji: "🎀",
    href: "https://zenn.dev/chiji/articles/b0669fc3094ce3",
    site: "Zenn",
    year: 2021,
  },
];
