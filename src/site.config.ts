// Everything about the site that isn't a post lives here.
export const site = {
  title: 'tinkeredwith',
  domain: 'tinkeredwith.com',
  url: 'https://tinkeredwith.com',
  description:
    "General notes for the things I've tinkered with. Each post is just something that I've learned along the way and thought I'd share.",
  author: 'David Harrison',
  firstName: 'David',

  // The site's major version. Bump it for a redesign or a big change in what the site is about.
  // Minor and patch numbers are worked out from the posts (see src/lib/versions.ts).
  major: 1,

  repo: 'https://github.com/nexfortisme/tinkeredwith',
  branch: 'main',

  about: {
    role: 'Full-stack software engineer',
    basedIn: 'DC area',
    currently: 'Building a control panel for my home server',
    // Put a square photo in public/ and set its path, e.g. '/me.jpg'. Leave null to hide the slot.
    photo: null as string | null,
  },

  elsewhere: [
    { label: 'github', href: 'https://github.com/nexfortisme' },
    { label: 'dharrison.dev', href: 'https://dharrison.dev' },
    // { label: 'nexfortisme.com', href: 'https://nexfortisme.com' },
    // { label: 'linkedin/', href: 'https://www.linkedin.com/in/harrison042' },
  ],
} as const;

export const links = {
  newIssue: `${site.repo}/issues/new`,
  ideaIssue: `${site.repo}/issues/new?labels=idea&title=Idea:%20`,
  postIssue: (title: string) =>
    `${site.repo}/issues/new?title=${encodeURIComponent(`Bug in "${title}"`)}`,
  postSource: (file: string) => `${site.repo}/blob/${site.branch}/${file}`,
  postHistory: (file: string) => `${site.repo}/commits/${site.branch}/${file}`,
};

export const nav = [
  { label: 'releases', href: '/' },
  { label: 'patches', href: '/patches/' },
  { label: 'roadmap', href: '/roadmap/' },
  { label: 'about', href: '/about/' },
  { label: 'rss', href: '/rss.xml' },
];
