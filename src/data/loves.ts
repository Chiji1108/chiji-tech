// The technology I am fond of, one row per kind. The names are the same in every language.
// `loves` is what I mean to keep building with; `crushes` is what I like without that commitment.
export interface Love {
  category: string;
  // `icon` is the site's own favicon, saved under public/loves.
  items: { href: string; icon: string; name: string }[];
}

export const loves: Love[] = [
  {
    category: "Web",
    items: [
      {
        name: "Solid 2.0",
        icon: "/loves/solid.svg",
        href: "https://www.solidjs.com",
      },
    ],
  },
  {
    category: "CSS",
    items: [
      {
        name: "Panda CSS",
        icon: "/loves/panda-css.png",
        href: "https://panda-css.com",
      },
    ],
  },
  {
    category: "UI",
    items: [
      {
        name: "Vercel UI SDK",
        icon: "/loves/ui-sdk.png",
        href: "https://ui-sdk.dev",
      },
    ],
  },
  {
    category: "Auth",
    items: [
      {
        name: "Better Auth",
        icon: "/loves/better-auth.svg",
        href: "https://better-auth.com",
      },
    ],
  },
  {
    category: "Language",
    items: [
      {
        name: "Swift",
        icon: "/loves/swift.png",
        href: "https://www.swift.org",
      },
    ],
  },
  {
    category: "PaaS",
    items: [
      {
        name: "Cloudflare",
        icon: "/loves/cloudflare.svg",
        href: "https://workers.cloudflare.com",
      },
    ],
  },
  {
    category: "DBaaS",
    items: [
      {
        name: "SurrealDB Earth",
        icon: "/loves/surrealdb-earth.svg",
        href: "https://surrealdb.com/earth",
      },
    ],
  },
];

export const crushes: Love[] = [
  {
    category: "Backend",
    items: [
      {
        name: "ElysiaJS",
        icon: "/loves/elysia.png",
        href: "https://elysiajs.com",
      },
    ],
  },
  {
    category: "BaaS",
    items: [
      {
        name: "Convex",
        icon: "/loves/convex.png",
        href: "https://www.convex.dev",
      },
    ],
  },
  {
    category: "Analytics",
    items: [
      {
        name: "PostHog",
        icon: "/loves/posthog.svg",
        href: "https://posthog.com",
      },
    ],
  },
  {
    category: "Local-First",
    items: [
      {
        name: "Jazz.tools",
        icon: "/loves/jazz.png",
        href: "https://jazz.tools",
      },
    ],
  },
];
