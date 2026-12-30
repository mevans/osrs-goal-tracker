/** Canonical site metadata — single source of truth for SEO assets and meta tags. */
export const SITE = {
  origin: 'https://planscape.studio',
  host: 'planscape.studio',
  name: 'Planscape',
  title: 'Planscape — OSRS Quest & Goal Planner',
  description:
    "Map out your OSRS grind. Chain together quests, skill targets, and unlocks — see what you can do now, what's blocked, and where the biggest bottlenecks are.",
  themeColor: '#92400e',
  githubRepo: 'https://github.com/mevans/osrs-goal-tracker',
  /** Shown on the privacy page. */
  privacyContact: {
    name: 'Matt Evans',
    label: 'matthew@evans99.co.uk',
    url: 'mailto:matthew@evans99.co.uk',
  },
} as const;
