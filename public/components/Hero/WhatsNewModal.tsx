"use client";

import { useEffect } from "react";
import { X, ArrowUpRight } from "lucide-react";
import { useSound } from "@pipiu/next";

interface WhatsNewModalProps {
  open: boolean;
  onClose: () => void;
}

const updates = [
  {
    version: "01",
    title: "Interactive Profile Gallery",
    description:
      "Smooth image transitions, automatic rotation, and tap-and-swipe navigation.",
  },
  {
    version: "02",
    title: "Event Themes",
    description:
      "Seasonal themes for Christmas, New Year, Halloween, and Birthday celebrations.",
  },
  {
    version: "03",
    title: "Responsive Hero Layout",
    description:
      "Refined mobile positioning, spacing, and responsive behavior.",
  },
  {
    version: "04",
    title: "Portfolio Enhancements",
    description:
      "Improved animations, component structure, and visual consistency.",
  },
];

export default function WhatsNewModal({ open, onClose }: WhatsNewModalProps) {
  const { play } = useSound("close");
  const handleClose = () => {
    play();
    onClose();
  };

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-200"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) handleClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="whats-new-title"
        className="w-full max-w-[460px] overflow-hidden rounded-2xl border border-white/10 bg-[#111111] text-white shadow-2xl animate-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="flex items-start justify-between px-6 pb-5 pt-6 sm:px-7">
          <div>
            <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-gray-400">
              Portfolio Updates
            </p>

            <h2
              id="whats-new-title"
              className="text-2xl font-semibold tracking-tight text-white"
            >
              What's New<span className="text-gray-500">.</span>
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              A few things I've been working on.
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close What's New"
            className="rounded-full p-2 text-gray-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X size={18} />
          </button>
        </div>

        {/* Changelog */}
        <div className="max-h-[55vh] overflow-y-auto px-6 sm:px-7">
          <div className="border-t border-white/10">
            {updates.map((update) => (
              <div
                key={update.version}
                className="grid grid-cols-[32px_1fr] gap-3 border-b border-white/[0.08] py-5"
              >
                <span className="pt-0.5 font-mono text-xs text-gray-500">
                  {update.version}
                </span>

                <div>
                  <h3 className="text-sm font-medium tracking-wide text-white">
                    {update.title}
                  </h3>

                  <p className="mt-1.5 text-sm leading-relaxed text-gray-400">
                    {update.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-5 sm:px-7">
          <span className="text-xs text-gray-500">
            Always building. Always improving.
          </span>

          <button
            type="button"
            onClick={handleClose}
            className="group inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Got it
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
