import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Background } from "./Background";
import { FONT } from "./fonts";
import { SceneView } from "./Scenes";
import { THEMES } from "./theme";
import { ReelProps, sceneSeconds } from "./types";

const ProgressBar: React.FC<{ color: string }> = ({ color }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <div style={{ position: "absolute", top: 70, left: 90, right: 90, height: 10, borderRadius: 10, background: "rgba(255,255,255,0.18)" }}>
      <div
        style={{
          width: `${(frame / (durationInFrames - 1)) * 100}%`,
          height: "100%",
          borderRadius: 10,
          background: color,
          marginLeft: "auto", // fills right-to-left
        }}
      />
    </div>
  );
};

/** Small @handle at the bottom — hidden while a CTA scene already shows it. */
const Footer: React.FC<{ handle: string; color: string; hiddenRanges: [number, number][] }> = ({ handle, color, hiddenRanges }) => {
  const frame = useCurrentFrame();
  const hidden = hiddenRanges.some(([a, b]) => frame >= a && frame < b);
  return (
    <div
      style={{
        position: "absolute",
        bottom: 110,
        width: "100%",
        textAlign: "center",
        fontSize: 38,
        fontWeight: 700,
        color,
        letterSpacing: 1,
        opacity: hidden ? 0 : 1,
      }}
    >
      {handle}
    </div>
  );
};

export const Reel: React.FC<ReelProps> = ({ theme: themeName, handle, music, backgroundVideo, scenes }) => {
  const theme = THEMES[themeName] ?? THEMES.night;
  const { fps, durationInFrames } = useVideoConfig();

  let from = 0;
  let points = 0;
  const ctaRanges: [number, number][] = [];
  const items = scenes.map((scene, i) => {
    const dur = Math.round(sceneSeconds(scene) * fps);
    if (scene.type === "cta") ctaRanges.push([from, from + dur]);
    const pointIndex = scene.type === "point" ? points++ : 0;
    const el = (
      <Sequence key={i} from={from} durationInFrames={dur}>
        <SceneView scene={scene} theme={theme} pointIndex={pointIndex} handle={handle} />
      </Sequence>
    );
    from += dur;
    return el;
  });

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <Background theme={theme} video={backgroundVideo} />
      {items}
      <ProgressBar color={theme.accent} />
      <Footer handle={handle} color={theme.muted} hiddenRanges={ctaRanges} />
      {music ? (
        <Audio
          src={staticFile(music)}
          volume={(f) =>
            interpolate(f, [0, 15, durationInFrames - 30, durationInFrames], [0, 0.6, 0.6, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      ) : null}
    </AbsoluteFill>
  );
};
