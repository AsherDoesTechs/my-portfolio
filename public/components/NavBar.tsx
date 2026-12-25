"use client";

import { useCallback, useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useSound } from "@pipiu/next";
import WhatsNewModal from "./Hero/WhatsNewModal";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const [isWhatsNewOpen, setIsWhatsNewOpen] = useState(false);

  const { play } = useSound("click");

  const closeMenu = useCallback(() => {
    play();
    setIsOpen(false);
  }, [play]);

  const openWhatsNew = () => {
    closeMenu();
    setIsWhatsNewOpen(true);
  };

  // Track the section currently occupying the activation point.
  useEffect(() => {
    const sections = links
      .map(({ href }) => ({
        href,
        element: document.getElementById(href.slice(1)),
      }))
      .filter(
        (
          section,
        ): section is {
          href: string;
          element: HTMLElement;
        } => section.element instanceof HTMLElement,
      );

    if (!sections.length) return;

    let ticking = false;

    const updateActiveSection = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        const scrollPosition = window.scrollY;
        const documentHeight = document.documentElement.scrollHeight;
        const viewportHeight = window.innerHeight;

        // At the very top, keep Home active.
        if (scrollPosition < 50) {
          setActiveHref("#home");
          ticking = false;
          return;
        }

        // At the bottom, highlight the last available section.
        if (scrollPosition + viewportHeight >= documentHeight - 10) {
          setActiveHref(sections[sections.length - 1].href);
          ticking = false;
          return;
        }

        // Use a consistent activation line near the top of the viewport.
        const activationPoint = 120;

        // Find the section that actually contains the activation line.
        const currentSection = sections.find(({ element }) => {
          const rect = element.getBoundingClientRect();

          return rect.top <= activationPoint && rect.bottom > activationPoint;
        });

        if (currentSection) {
          setActiveHref(currentSection.href);
        } else {
          // If between sections, select the closest section.
          const nearestSection = sections.reduce((nearest, section) => {
            const distance = Math.abs(
              section.element.getBoundingClientRect().top - activationPoint,
            );

            const nearestDistance = Math.abs(
              nearest.element.getBoundingClientRect().top - activationPoint,
            );

            return distance < nearestDistance ? section : nearest;
          });

          setActiveHref(nearestSection.href);
        }

        ticking = false;
      });
    };

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveSection);

    window.addEventListener("hashchange", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      window.removeEventListener("hashchange", updateActiveSection);
    };
  }, []);

  // Close menu with Escape.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeMenu]);

  // Lock background scrolling while menu is open.
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Handle navigation clicks.
  const handleNavigation = () => {
    closeMenu();
  };

  return (
    <>
      {/* Floating Burger Button */}
      <button
        type="button"
        onClick={() => {
          play();
          setIsOpen((previous) => !previous);
        }}
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isOpen}
        aria-controls="floating-navigation"
        className="fixed right-6 top-6 z-[100] flex h-12 w-12 items-center justify-center cursor-pointer rounded-xl border border-gray-200 bg-white text-black shadow-lg transition-all duration-300 hover:scale-105 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
      >
        {isOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Background Overlay */}
      <div
        onClick={closeMenu}
        aria-hidden="true"
        className={`fixed inset-0 z-[90] bg-black/20 backdrop-blur-[2px] transition-opacity duration-300 ${
          isOpen
            ? "visible opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
      />

      {/* Floating Navigation Panel */}
      <div
        id="floating-navigation"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`fixed right-4 top-20 z-[100] w-[min(16rem,calc(100vw-2rem))] origin-top-right rounded-2xl border border-gray-200 bg-white p-4 shadow-2xl transition-all duration-300 ease-out sm:right-6 ${
          isOpen
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible pointer-events-none -translate-y-3 scale-95 opacity-0"
        }`}
      >
        {/* Header */}
        <div className="mb-3 border-b border-gray-100 px-2 pb-3">
          <p className="text-sm font-bold text-black">
            Asher Basco<span className="text-gray-400">.</span>
          </p>
          <p className="mt-1 text-xs text-gray-400">Navigate portfolio</p>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Main navigation" className="flex flex-col gap-1">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              aria-current={activeHref === href ? "location" : undefined}
              onClick={handleNavigation}
              className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                activeHref === href
                  ? "bg-gray-100 text-black"
                  : "text-gray-600 hover:bg-gray-50 hover:text-black"
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* What's New */}
        <div className="mt-3 border-t border-gray-100 pt-3">
          <button
            type="button"
            onClick={openWhatsNew}
            className="group flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 cursor-pointer transition-colors hover:bg-gray-100 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
          >
            <span>What's New</span>
            <ArrowUpRight
              size={16}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </button>
        </div>

        {/* Hire Me */}
        <div className="mt-2 border-t border-gray-100 pt-3">
          <a
            href="#contact"
            onClick={handleNavigation}
            className="block rounded-lg bg-black px-4 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            Hire me
          </a>
        </div>
      </div>

      {/* What's New Modal */}
      <WhatsNewModal
        open={isWhatsNewOpen}
        onClose={() => setIsWhatsNewOpen(false)}
      />
    </>
  );
}
