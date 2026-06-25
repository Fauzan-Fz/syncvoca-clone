/**
 * Centralized chart colors — mirrors CSS custom properties in index.css.
 * ONLY place where inline hex is allowed (Recharts fill/stroke don't consume CSS vars).
 */
export const CHART_COLORS = {
  primary: '#2563eb',   /* --primary light */
  secondary: '#0d9488', /* --secondary light (teal — brand accent) */
  muted: '#94a3b8',     /* --muted-foreground light */
} as const
