import React from "react";
import { CalculateMetadataFunction, Composition } from "remotion";
import { Reel } from "./Reel";
import { ReelProps, sceneSeconds } from "./types";
import sample from "../data/sample.json";

export const FPS = 30;

const calculateMetadata: CalculateMetadataFunction<ReelProps> = ({ props }) => {
  const seconds = props.scenes.reduce((sum, s) => sum + sceneSeconds(s), 0);
  return { durationInFrames: Math.max(1, Math.round(seconds * FPS)) };
};

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Reel"
    component={Reel}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={300}
    defaultProps={sample as ReelProps}
    calculateMetadata={calculateMetadata}
  />
);
