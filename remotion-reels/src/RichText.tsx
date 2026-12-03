import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Theme } from "./theme";

/**
 * Renders text word by word with a spring pop-in.
 * Wrap words in *asterisks* to highlight them with the accent colour.
 */
export const RichText: React.FC<{
  text: string;
  theme: Theme;
  fontSize: number;
  weight?: number;
  color?: string;
  delay?: number;
  stagger?: number;
  lineHeight?: number;
}> = ({ text, theme, fontSize, weight = 900, color, delay = 0, stagger = 3, lineHeight = 1.35 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // "*a b*" highlights both words: split into segments first, then into words.
  const words = text
    .split(/(\*[^*]+\*)/)
    .flatMap((seg) => {
      const hl = /^\*[^*]+\*$/.test(seg);
      return (hl ? seg.slice(1, -1) : seg)
        .split(/\s+/)
        .filter(Boolean)
        .map((w) => ({ w, hl }));
    });

  return (
    <div
      style={{
        direction: "rtl",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        columnGap: fontSize * 0.28,
        rowGap: fontSize * 0.12,
        fontSize,
        fontWeight: weight,
        lineHeight,
        color: color ?? theme.text,
        textAlign: "center",
      }}
    >
      {words.map(({ w: word, hl: highlight }, i) => {
        const p = spring({ frame: frame - delay - i * stagger, fps, config: { damping: 12, stiffness: 160, mass: 0.6 } });
        const y = interpolate(p, [0, 1], [fontSize * 0.6, 0]);
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: interpolate(p, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
              transform: `translateY(${y}px) scale(${interpolate(p, [0, 1], [0.7, 1])})${highlight ? " rotate(-2deg)" : ""}`,
              ...(highlight
                ? {
                    background: theme.accent,
                    color: theme.accentText,
                    padding: `0 ${fontSize * 0.22}px`,
                    borderRadius: fontSize * 0.18,
                  }
                : { textShadow: "0 6px 30px rgba(0,0,0,0.45)" }),
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
