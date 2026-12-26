"use client";

import { useRef, useState } from "react";
import MuxPlayer, {
  type MuxCSSProperties,
  type MuxPlayerRefAttributes,
} from "@mux/mux-player-react";
import { REEL_PLAYBACK_ID } from "@/lib/work";

const playerStyle: MuxCSSProperties = {
  "--controls": "none",
  "--media-object-fit": "cover",
  "--media-background-color": "transparent",
  height: "100%",
  width: "100%",
};

const control =
  "min-h-11 bg-ink px-4 font-semibold text-paper transition-colors hover:bg-paper hover:text-ink";

export default function ReelPlayer({
  onTime,
}: {
  onTime?: (seconds: number) => void;
}) {
  const player = useRef<MuxPlayerRefAttributes>(null);
  // Loaded client-side only, so matchMedia is always there.
  const [autoPlay] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const togglePlay = () => {
    const el = player.current;
    if (!el) return;
    if (el.paused) el.play()?.catch(() => {});
    else el.pause();
  };

  return (
    <>
      <MuxPlayer
        ref={player}
        playbackId={REEL_PLAYBACK_ID}
        streamType="on-demand"
        autoPlay={autoPlay}
        muted={muted}
        loop
        playsInline
        nohotkeys
        disableTracking
        aria-label="Kolimo Multimedia showreel"
        onPlaying={() => {
          setStarted(true);
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={() => onTime?.(player.current?.currentTime ?? 0)}
        className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
          started ? "opacity-100" : "opacity-0"
        }`}
        style={playerStyle}
      />
      <div className="absolute bottom-0 left-0 flex">
        <button type="button" onClick={togglePlay} className={control}>
          {playing ? "Pause" : "Play"}
          <span className="sr-only"> showreel</span>
        </button>
        <button type="button" onClick={() => setMuted(!muted)} className={control}>
          {muted ? "Sound on" : "Sound off"}
        </button>
      </div>
    </>
  );
}
