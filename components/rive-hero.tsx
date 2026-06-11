"use client";

import Rive, { Alignment, Fit, Layout } from "@rive-app/react-webgl2";

const layout = new Layout({
  fit: Fit.Contain,
  alignment: Alignment.Center,
});

export function RiveHero() {
  return (
    <Rive
      src="/rive-and-code.riv"
      layout={layout}
      className="rive-canvas"
      aria-label="Animated code and technology illustration"
    />
  );
}
