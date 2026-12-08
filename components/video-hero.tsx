"use client";

import React from "react";
import MuxPlayer from "@mux/mux-player-react";

export function VideoHeroBackground() {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      <MuxPlayer
        playbackId="maver7qtAkM1D851kcQFFmj01BcWGYFlrIB8tlSDLHRA"
        autoPlay
        loop
        muted
        playsInline
        streamType="on-demand"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          "--controls": "none",
          "--media-object-fit": "cover",
          "--media-object-position": "center",
        } as any}
        className="w-full h-full"
      />
    </div>
  );
}
