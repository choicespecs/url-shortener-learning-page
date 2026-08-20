export const CATEGORY_META = {
  "data-flow": {
    label: "Core Data Flow",
    color: "var(--color-accent-orange)",
    glow: "var(--glow-orange)",
  },
  scaling: {
    label: "Scaling & Infra",
    color: "var(--color-accent-blue)",
    glow: "var(--glow-blue)",
  },
  auxiliary: {
    label: "Auxiliary Systems",
    color: "var(--color-accent-violet)",
    glow: "var(--glow-violet)",
  },
} as const;

export type Category = keyof typeof CATEGORY_META;
