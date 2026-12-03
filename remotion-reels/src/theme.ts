import { ThemeName } from "./types";

export type Theme = {
  bg: [string, string];
  blobs: [string, string, string];
  text: string;
  muted: string;
  accent: string;
  accentText: string;
};

export const THEMES: Record<ThemeName, Theme> = {
  night: {
    bg: ["#0b0f1a", "#141b2e"],
    blobs: ["#4f46e5", "#06b6d4", "#a855f7"],
    text: "#ffffff",
    muted: "rgba(255,255,255,0.72)",
    accent: "#facc15",
    accentText: "#111827",
  },
  sunset: {
    bg: ["#1a0b12", "#2b1020"],
    blobs: ["#f43f5e", "#f97316", "#eab308"],
    text: "#fff7ed",
    muted: "rgba(255,247,237,0.75)",
    accent: "#fde047",
    accentText: "#1f1300",
  },
  mint: {
    bg: ["#03120e", "#08221b"],
    blobs: ["#10b981", "#22d3ee", "#84cc16"],
    text: "#ecfdf5",
    muted: "rgba(236,253,245,0.75)",
    accent: "#34d399",
    accentText: "#022c22",
  },
};
