"use client";

import { useEffect, useRef } from "react";
import { X, ArrowUpRight } from "lucide-react";
import { useSound } from "@pipiu/next";

interface ProjectModalProps {
  open: boolean;
  onClose: () => void;
  project: {
    title: string;
    description: string | string[];
    tech: string;
    comingSoon: boolean;
    link?: string;
  } | null;
}

export default function ProjectModal({
  open,
  onClose,
  project,
}: ProjectModalProps) {
  const { play } = useSound("click");

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open || !project) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab" || !dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [open, project]);

  if (!open || !project) return null;

  const description = Array.isArray(project.description)
    ? project.description
    : [project.description];

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2">
            <h2
              id="project-modal-title"
              className="text-xl font-bold text-black"
            >
              {project.title}
            </h2>

            {project.comingSoon && (
              <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-700">
                Coming Soon
              </span>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="rounded-lg p-2 text-gray-500 transition-colors cursor-pointer hover:bg-gray-100 hover:text-black"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div className="space-y-2">
            {description.map((paragraph, index) => (
              <p key={index} className="text-sm leading-relaxed text-gray-600">
                {paragraph}
              </p>
            ))}
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Tech Stack
            </p>
            <p className="mt-1 text-sm font-medium text-gray-800">
              {project.tech}
            </p>
          </div>

          {project.comingSoon ? (
            <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
              This project is currently in development. Details are finalized
              before launch.
            </p>
          ) : (
            project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-black px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-gray-800"
              >
                View Project
              </a>
            )
          )}

          <a
            href={`mailto:Asherbasco93@gmail.com?subject=${encodeURIComponent(
              `Inquiry About ${project.title}`,
            )}`}
            onClick={() => play()}
            className="group flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-center text-sm font-semibold text-gray-800 transition-all duration-200 hover:border-gray-300 hover:bg-gray-50 active:scale-[0.98]"
          >
            Interested? Let's discuss this project.
            <ArrowUpRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </div>
  );
}
