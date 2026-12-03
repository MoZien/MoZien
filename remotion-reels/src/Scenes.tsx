import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { RichText } from "./RichText";
import { Theme } from "./theme";
import { Scene } from "./types";

const PAD = 90;

/** Fade/slide in at the start of a scene and out at the end. */
export const SceneFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const inP = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: "clamp" });
  const outP = interpolate(frame, [durationInFrames - 8, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });
  const scale = interpolate(frame, [0, durationInFrames], [1, 1.04]);
  return (
    <AbsoluteFill
      style={{
        opacity: Math.min(inP, outP),
        transform: `scale(${scale}) translateY(${(1 - outP) * -60}px)`,
        justifyContent: "center",
        alignItems: "center",
        padding: PAD,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const Hook: React.FC<{ s: Extract<Scene, { type: "hook" }>; theme: Theme }> = ({ s, theme }) => (
  <SceneFrame>
    <RichText text={s.text} theme={theme} fontSize={112} stagger={4} />
    {s.sub ? (
      <div style={{ marginTop: 50 }}>
        <RichText text={s.sub} theme={theme} fontSize={52} weight={700} color={theme.muted} delay={18} stagger={2} />
      </div>
    ) : null}
  </SceneFrame>
);

const Point: React.FC<{ s: Extract<Scene, { type: "point" }>; theme: Theme; index: number }> = ({ s, theme, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const badge = spring({ frame, fps, config: { damping: 9, stiffness: 140 } });
  const textIn = interpolate(frame, [22, 34], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <SceneFrame>
      <div
        style={{
          width: 190,
          height: 190,
          borderRadius: 56,
          background: theme.accent,
          color: theme.accentText,
          fontSize: 120,
          fontWeight: 900,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${badge}) rotate(${interpolate(badge, [0, 1], [-25, -6])}deg)`,
          boxShadow: "0 25px 60px rgba(0,0,0,0.35)",
          marginBottom: 70,
        }}
      >
        {s.emoji ?? (index + 1).toLocaleString("ar-EG")}
      </div>
      <RichText text={s.title} theme={theme} fontSize={92} delay={6} />
      {s.text ? (
        <div
          style={{
            marginTop: 44,
            direction: "rtl",
            textAlign: "center",
            fontSize: 50,
            fontWeight: 500,
            lineHeight: 1.6,
            color: theme.muted,
            opacity: textIn,
            transform: `translateY(${(1 - textIn) * 30}px)`,
          }}
        >
          {s.text}
        </div>
      ) : null}
    </SceneFrame>
  );
};

const Quote: React.FC<{ s: Extract<Scene, { type: "quote" }>; theme: Theme }> = ({ s, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const q = spring({ frame, fps, config: { damping: 14 } });
  return (
    <SceneFrame>
      <div style={{ fontSize: 320, lineHeight: 0.6, color: theme.accent, fontWeight: 900, opacity: q, transform: `scale(${q})`, marginBottom: 40 }}>
        ”
      </div>
      <RichText text={s.text} theme={theme} fontSize={78} weight={700} stagger={3} delay={6} lineHeight={1.5} />
    </SceneFrame>
  );
};

const Cta: React.FC<{ s: Extract<Scene, { type: "cta" }>; theme: Theme; handle: string }> = ({ s, theme, handle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pill = spring({ frame: frame - 14, fps, config: { damping: 10 } });
  const pulse = 1 + Math.sin(frame / 5) * 0.03;
  return (
    <SceneFrame>
      <RichText text={s.text} theme={theme} fontSize={100} stagger={4} />
      {s.sub ? (
        <div style={{ marginTop: 36 }}>
          <RichText text={s.sub} theme={theme} fontSize={52} weight={700} color={theme.muted} delay={10} stagger={2} />
        </div>
      ) : null}
      <div
        style={{
          marginTop: 80,
          padding: "26px 64px",
          borderRadius: 999,
          background: theme.accent,
          color: theme.accentText,
          fontSize: 58,
          fontWeight: 900,
          direction: "ltr",
          transform: `scale(${pill * pulse})`,
          boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
        }}
      >
        {handle}
      </div>
    </SceneFrame>
  );
};

export const SceneView: React.FC<{ scene: Scene; theme: Theme; pointIndex: number; handle: string }> = ({
  scene, theme, pointIndex, handle,
}) => {
  switch (scene.type) {
    case "hook":
      return <Hook s={scene} theme={theme} />;
    case "point":
      return <Point s={scene} theme={theme} index={pointIndex} />;
    case "quote":
      return <Quote s={scene} theme={theme} />;
    case "cta":
      return <Cta s={scene} theme={theme} handle={handle} />;
  }
};
