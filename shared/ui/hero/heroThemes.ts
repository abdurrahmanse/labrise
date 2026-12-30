import type { PageHeroTheme } from "./types";

export interface HeroThemeStyles {
  badgeContainer: string;
  badgeText: string;
  radarPing: string;
  radarDot: string;
  gradient: string;
  defaultHighlightIcon: string;
  spotlight: string;
  orbLeft: string;
  orbRight: string;
}

const spotlight = (color: string) =>
  `radial-gradient(ellipse 85% 60% at 50% -15%, color-mix(in srgb, ${color} 22%, transparent) 0%, color-mix(in srgb, ${color} 8%, transparent) 45%, transparent 75%)`;

/** The badge is shared; each theme has its own title gradient and spotlight colour. */
const base = {
  badgeContainer: "bg-indigo-400/10 border-indigo-400/40 shadow-transparent",
  badgeText: "text-slate-100",
  radarPing: "bg-rose-400",
  radarDot: "bg-rose-400",
  defaultHighlightIcon: "text-indigo-400",
  orbLeft: "bg-indigo-400/10",
  orbRight: "bg-rose-400/10"
};

export const THEME_STYLES: Record<PageHeroTheme, HeroThemeStyles> = {
  indigo: { ...base, gradient: "from-[var(--c-primary)] via-[var(--c-primary)] to-[var(--c-red)]", spotlight: spotlight("var(--c-primary)") },
  cyan: { ...base, gradient: "from-[var(--c-primary)] via-[var(--c-primary)] to-[var(--c-red)]", spotlight: spotlight("var(--c-primary)") },
  purple: { ...base, gradient: "from-[var(--c-primary)] via-[var(--c-primary)] to-[var(--c-red)]", spotlight: spotlight("var(--c-red)") },
  emerald: { ...base, gradient: "from-[var(--c-primary)] via-[var(--c-primary)] to-[var(--c-red)]", spotlight: spotlight("var(--c-primary)") },
  amber: { ...base, gradient: "from-[var(--c-primary)] via-[var(--c-primary)] to-[var(--c-red)]", spotlight: spotlight("var(--c-red)") },
  blue: { ...base, gradient: "from-[var(--c-primary)] via-[var(--c-primary)] to-[var(--c-red)]", spotlight: spotlight("var(--c-primary)") }
};
