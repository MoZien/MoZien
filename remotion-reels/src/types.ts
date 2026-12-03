export type Scene =
  | { type: "hook"; text: string; sub?: string; seconds?: number }
  | { type: "point"; title: string; text?: string; emoji?: string; seconds?: number }
  | { type: "quote"; text: string; seconds?: number }
  | { type: "cta"; text: string; sub?: string; seconds?: number };

export type ThemeName = "night" | "sunset" | "mint";

export type ReelProps = {
  theme: ThemeName;
  handle: string;
  /** file inside /public, e.g. "music.mp3" (optional) */
  music?: string;
  /** file inside /public, e.g. "bg.mp4" — played muted behind the text (optional) */
  backgroundVideo?: string;
  scenes: Scene[];
};

export const DEFAULT_SECONDS: Record<Scene["type"], number> = {
  hook: 3,
  point: 4,
  quote: 4,
  cta: 3,
};

export const sceneSeconds = (s: Scene) => s.seconds ?? DEFAULT_SECONDS[s.type];
