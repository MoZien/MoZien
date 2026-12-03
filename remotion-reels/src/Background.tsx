import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { Theme } from "./theme";

const Blob: React.FC<{ color: string; x: number; y: number; size: number; speed: number; phase: number }> = ({
  color, x, y, size, speed, phase,
}) => {
  const f = useCurrentFrame();
  const dx = Math.sin(f * speed + phase) * 140;
  const dy = Math.cos(f * speed * 0.8 + phase) * 180;
  return (
    <div
      style={{
        position: "absolute",
        left: x + dx - size / 2,
        top: y + dy - size / 2,
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        filter: "blur(140px)",
        opacity: 0.55,
      }}
    />
  );
};

export const Background: React.FC<{ theme: Theme; video?: string }> = ({ theme, video }) => (
  <AbsoluteFill style={{ background: `linear-gradient(160deg, ${theme.bg[0]}, ${theme.bg[1]})` }}>
    {video ? (
      <>
        <OffthreadVideo src={staticFile(video)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <AbsoluteFill style={{ background: "rgba(0,0,0,0.55)" }} />
      </>
    ) : (
      <>
        <Blob color={theme.blobs[0]} x={250} y={420} size={700} speed={0.021} phase={0} />
        <Blob color={theme.blobs[1]} x={850} y={1100} size={650} speed={0.017} phase={2} />
        <Blob color={theme.blobs[2]} x={400} y={1650} size={600} speed={0.025} phase={4} />
      </>
    )}
    {/* subtle vignette */}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.55) 100%)" }} />
  </AbsoluteFill>
);
