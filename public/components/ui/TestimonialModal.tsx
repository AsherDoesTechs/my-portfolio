"use client";

import { useEffect } from "react";
import { X, MessageSquareQuote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import TestimonialCard from "../../../src/app/testimonial/TestimonialCard";

type TestimonialModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function TestimonialModal({
  isOpen,
  onClose,
}: TestimonialModalProps) {
  // Handle Escape key and prevent background scrolling.
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6"
      role="presentation"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close testimonials modal"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/60 backdrop-blur-sm"
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="testimonial-modal-title"
        className="relative z-10 flex max-h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-5 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-700">
              <MessageSquareQuote size={19} />
            </div>

            <div>
              <h2
                id="testimonial-modal-title"
                className="text-lg font-semibold tracking-tight text-black sm:text-xl"
              >
                Testimonials
              </h2>

              <p className="mt-0.5 text-xs text-gray-500 sm:text-sm">
                Kind words and feedback from people I've worked with.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-gray-500 cursor-pointer transition-colors hover:bg-gray-100 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
          >
            <X size={19} />
          </button>
        </div>

        {/* Testimonial Count */}
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3 sm:px-7">
          <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
            Community feedback
          </p>

          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
            {testimonials.length}{" "}
            {testimonials.length === 1 ? "testimonial" : "testimonials"}
          </span>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7">
          {testimonials.length > 0 ? (
            <div className="grid grid-cols-1 gap-5">
              {testimonials.map((testimonial, index) => (
                <TestimonialCard key={index} {...testimonial} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <MessageSquareQuote size={32} className="mb-3 text-gray-300" />

              <p className="text-sm font-medium text-gray-700">
                No testimonials yet
              </p>

              <p className="mt-1 text-xs text-gray-400">
                Feedback will appear here when available.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-gray-100 bg-gray-50/70 px-5 py-4 sm:px-7">
          <p className="hidden text-xs text-gray-400 sm:block">
            Grateful for every opportunity to collaborate.
          </p>

          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white cursor-pointer transition-colors hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 sm:ml-auto sm:w-auto"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
