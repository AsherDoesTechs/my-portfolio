"use client";

import { usePipiuControls } from "@pipiu/next";
import { Volume2, VolumeX } from "lucide-react";

export default function SoundToggle() {
  const { muted, toggleMute } = usePipiuControls();

  return (
    <button
      type="button"
      onClick={toggleMute}
      aria-label={muted ? "Enable sound effects" : "Disable sound effects"}
      aria-pressed={!muted}
      title={muted ? "Enable sound effects" : "Disable sound effects"}
      className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center cursor-pointer justify-center rounded-full border border-gray-300 bg-white/90 text-gray-800 shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-violet-500 hover:text-violet-600"
    >
      {muted ? <VolumeX size={21} /> : <Volume2 size={21} />}
    </button>
  );
}
