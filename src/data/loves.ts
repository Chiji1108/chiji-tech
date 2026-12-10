// The technology I am fond of, one row per kind. The names are the same in every language.
export interface Love {
  category: string;
  items: { href: string; name: string }[];
}

export const loves: Love[] = [
  {
    category: "Web",
    items: [{ name: "Solid 2.0", href: "https://www.solidjs.com" }],
  },
  {
    category: "CSS",
    items: [{ name: "Panda CSS", href: "https://panda-css.com" }],
  },
  {
    category: "UI Components",
    items: [
      { name: "Vercel UI SDK", href: "https://github.com/vercel-labs/ui" },
    ],
  },
  {
    category: "Backend",
    items: [{ name: "ElysiaJS", href: "https://elysiajs.com" }],
  },
  {
    category: "Language",
    items: [
      { name: "Swift", href: "https://www.swift.org" },
      // Not a language you can install: the one Ryan Carniato imagines in this article.
      {
        name: "ReactiveScript",
        href: "https://dev.to/playfulprogramming/the-quest-for-reactivescript-3ka3",
      },
    ],
  },
  {
    category: "PaaS",
    items: [{ name: "Cloudflare", href: "https://workers.cloudflare.com" }],
  },
  {
    category: "BaaS",
    items: [{ name: "Convex", href: "https://www.convex.dev" }],
  },
  {
    category: "Analytics",
    items: [{ name: "PostHog", href: "https://posthog.com" }],
  },
  {
    category: "Graph DB",
    items: [{ name: "SurrealDB", href: "https://surrealdb.com" }],
  },
  {
    category: "Local-First",
    items: [{ name: "Jazz.tools", href: "https://jazz.tools" }],
  },
];
