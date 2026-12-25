"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useSound } from "@pipiu/next";
import { ArrowUpRight } from "lucide-react";

import { useEventTheme } from "../../hooks/useEventThemes";
import { GREETINGS } from "../../constants/greetings";
import { useBirthdayCountdown } from "../../hooks/useBirthdayCountdown";

import DevThemeButtons from "../Hero/DevThemeButtons";
import BirthdayCountdown from "../Hero/BirthdayCountdown";
import WhatsNewModal from "../Hero/WhatsNewModal";

const Snow = dynamic(() => import("@/effects/Snow"), { ssr: false });
const Fireworks = dynamic(() => import("@/effects/FireWorks"), {
  ssr: false,
});

const GREETING_OPTIONS = {
  default: [
    "Hello!",
    "Heyooo!",
    "Oh, hi there!",
    "Kumusta!",
    "Hola!",
    "Bonjour!",
    "Ciao!",
    "こんにちは!",
  ],
  christmas: ["Merry Christmas!", "Ho ho hello!", "Season's greetings!"],
  newyear: ["Happy New Year!", "Cheers!", "Here's to new beginnings!"],
  halloween: ["Boo!", "Hey, spooky!", "Trick or treat!"],
  birthday: ["It's my birthday!", "Birthday vibes!", "Make a wish!"],
};

const CURSOR_COLORS = {
  default: "bg-violet-600",
  christmas: "bg-emerald-400",
  newyear: "bg-yellow-400",
  halloween: "bg-orange-500",
  birthday: "bg-pink-600",
};

// Add new image entries here when you add photos to public/img.
const PROFILE_IMAGES = [
  {
    src: "/img/Asher_Basco.jpg",
    alt: "Asher Basco - Profile portrait",
  },
  {
    src: "/img/Asher_Basco_2.jpg",
    alt: "Asher Basco - Portrait 2",
  },
  {
    src: "/img/Asher_Basco_3.jpg",
    alt: "Asher Basco - Portrait 3",
  },
  {
    src: "/img/Asher_Basco_5.jpg",
    alt: "Asher Basco - Portrait 5",
  },
];

const TYPE_SPEED = 130;
const DELETE_SPEED = 85;
const GREETING_PAUSE = 2500;
const SWIPE_THRESHOLD = 45;

const IMAGE_INTERVAL = 5000;
const IMAGE_TRANSITION_DURATION = 700;

export default function Hero() {
  const theme = useEventTheme();
  const { play } = useSound("click");

  const [testMode, setTestMode] = useState(false);
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [displayedGreeting, setDisplayedGreeting] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isWhatsNewOpen, setIsWhatsNewOpen] = useState(false);

  const pointerStartX = useRef<number | null>(null);
  const pointerStartY = useRef<number | null>(null);

  const { countdown, isBirthday, visible } = useBirthdayCountdown(
    theme,
    testMode,
  );

  const greetings =
    GREETING_OPTIONS[theme as keyof typeof GREETING_OPTIONS] ??
    GREETING_OPTIONS.default;

  const cursorColor =
    CURSOR_COLORS[theme as keyof typeof CURSOR_COLORS] ?? CURSOR_COLORS.default;

  // Birthday test mode
  useEffect(() => {
    setTestMode(!!localStorage.getItem("birthday-test-mode"));
  }, []);

  // Reset greeting when the event theme changes
  useEffect(() => {
    setGreetingIndex(0);
    setDisplayedGreeting("");
    setIsDeleting(false);
  }, [theme]);

  // Greeting typewriter animation
  useEffect(() => {
    const currentGreeting = greetings[greetingIndex];

    if (!currentGreeting) return;

    const delay = isDeleting
      ? DELETE_SPEED
      : displayedGreeting === currentGreeting
        ? GREETING_PAUSE
        : TYPE_SPEED;

    const timeout = window.setTimeout(() => {
      if (!isDeleting) {
        if (displayedGreeting.length < currentGreeting.length) {
          setDisplayedGreeting(
            currentGreeting.slice(0, displayedGreeting.length + 1),
          );
        } else {
          setIsDeleting(true);
        }
      } else if (displayedGreeting.length > 0) {
        setDisplayedGreeting(
          currentGreeting.slice(0, displayedGreeting.length - 1),
        );
      } else {
        setIsDeleting(false);
        setGreetingIndex((previous) => (previous + 1) % greetings.length);
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [displayedGreeting, isDeleting, greetingIndex, greetings]);

  // Automatically change the profile image.
  // The timer restarts whenever the active image changes.
  useEffect(() => {
    if (PROFILE_IMAGES.length <= 1) return;

    const interval = window.setInterval(() => {
      setActiveImageIndex((previous) => {
        return (previous + 1) % PROFILE_IMAGES.length;
      });
    }, IMAGE_INTERVAL);

    return () => window.clearInterval(interval);
  }, [activeImageIndex]);

  // Navigate to another profile image
  const changeImage = (direction: "next" | "previous") => {
    if (PROFILE_IMAGES.length <= 1) return;

    setActiveImageIndex((previous) => {
      if (direction === "next") {
        return (previous + 1) % PROFILE_IMAGES.length;
      }

      return (previous - 1 + PROFILE_IMAGES.length) % PROFILE_IMAGES.length;
    });

    void play();
  };

  // Track the starting position of a tap or swipe
  const handlePointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    pointerStartX.current = event.clientX;
    pointerStartY.current = event.clientY;

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  // Detect tap or horizontal swipe
  const handlePointerUp = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (pointerStartX.current === null || pointerStartY.current === null) {
      return;
    }

    const deltaX = event.clientX - pointerStartX.current;
    const deltaY = event.clientY - pointerStartY.current;

    pointerStartX.current = null;
    pointerStartY.current = null;

    // Ignore vertical movement to preserve normal page scrolling.
    if (Math.abs(deltaY) > Math.abs(deltaX)) return;

    // Swipe left: next image.
    if (Math.abs(deltaX) >= SWIPE_THRESHOLD) {
      changeImage(deltaX < 0 ? "next" : "previous");
      return;
    }

    // Short movement: treat as a tap.
    changeImage("next");
  };

  const handlePointerCancel = () => {
    pointerStartX.current = null;
    pointerStartY.current = null;
  };

  // Keyboard accessibility
  const handleGalleryKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
  ) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      changeImage("next");
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      changeImage("previous");
    }
  };

  return (
    <section
      id="home"
      className={`relative overflow-hidden
        ${theme === "christmas" ? "bg-christmas text-white" : ""}
        ${theme === "newyear" ? "bg-newyear text-white" : ""}
        ${theme === "halloween" ? "bg-halloween text-white" : ""}
        ${
          theme === "birthday"
            ? "bg-gradient-to-br from-pink-500 to-yellow-400 text-black"
            : ""
        }
        ${theme === "default" ? "bg-transparent text-black" : ""}
      `}
    >
      {/* Event background effects */}
      {theme === "christmas" && <Snow />}
      {theme === "newyear" && <Fireworks />}

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 py-20 md:grid-cols-2 md:gap-x-16 md:gap-y-8 md:py-24 lg:gap-x-24">
        {/* 1. Greetings */}
        <div className="order-1 flex min-h-[4.5rem] w-full items-center justify-center text-center md:col-start-1 md:row-start-1 md:justify-start md:text-left">
          <h1 className="flex min-h-[4.5rem] w-full items-center justify-center text-4xl font-bold tracking-tight sm:text-5xl md:justify-start md:text-5xl lg:text-6xl">
            <span className="inline-block">{displayedGreeting}</span>

            <span
              aria-hidden="true"
              className={`ml-1 inline-block h-[0.85em] w-[3px] shrink-0 rounded-full ${cursorColor} animate-pulse`}
            />
          </h1>
        </div>

        {/* 2. Happy Holidays / Event Greeting */}
        {theme !== "default" && GREETINGS[theme] && (
          <div
            className={`order-2 mt-0 w-full max-w-md justify-self-center rounded-xl border p-5 text-left backdrop-blur-md md:col-start-1 md:row-start-2 md:justify-self-start ${
              theme === "birthday"
                ? "border-black/10 bg-black/5"
                : "border-white/20 bg-white/10"
            }`}
          >
            <p
              className={`font-semibold ${
                theme === "birthday" ? "text-gray-900" : "text-white"
              }`}
            >
              {isBirthday
                ? GREETINGS["birthday"].title
                : GREETINGS[theme].title}
            </p>

            <p
              className={`mt-2 text-sm leading-relaxed ${
                theme === "birthday" ? "text-gray-800" : "text-white/90"
              }`}
            >
              {isBirthday
                ? GREETINGS["birthday"].message
                : GREETINGS[theme].message}
            </p>
          </div>
        )}

        {/* 3. Automatic, Tap and Swipe Profile Gallery */}
        <div className="relative order-3 flex w-full flex-col items-center justify-center md:col-start-2 md:row-start-1 md:row-span-5">
          {/* Interactive Main Image */}
          <button
            type="button"
            aria-label={`Profile photo ${activeImageIndex + 1} of ${PROFILE_IMAGES.length}. Tap for next photo or swipe to navigate.`}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            onKeyDown={handleGalleryKeyDown}
            className="relative isolate h-64 w-64 touch-pan-y select-none overflow-hidden rounded-[10%] bg-transparent shadow-xl cursor-pointer outline-none focus-visible:ring-4 focus-visible:ring-violet-500 sm:h-72 sm:w-72"
          >
            {PROFILE_IMAGES.map((image, index) => (
              <div
                key={image.src}
                className={`absolute inset-0 overflow-hidden transition-opacity ease-in-out ${
                  activeImageIndex === index
                    ? "z-10 opacity-100"
                    : "z-0 opacity-0"
                }`}
                style={{
                  transitionDuration: `${IMAGE_TRANSITION_DURATION}ms`,
                }}
                aria-hidden={activeImageIndex !== index}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  className={`pointer-events-none object-cover ${
                    index === 3 ? "scale-[1.12]" : "scale-100"
                  }`}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 768px) 80vw, 40vw"
                  draggable={false}
                />
              </div>
            ))}

            {/* Image Counter */}
            <div className="pointer-events-none absolute bottom-3 right-3 z-20 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
              {activeImageIndex + 1} / {PROFILE_IMAGES.length}
            </div>
          </button>

          {/* Interaction Hint */}
          <p
            className={`relative z-10 mt-4 text-xs ${
              theme === "default" ? "text-gray-500" : "text-white/70"
            }`}
          >
            Automatically changes, or tap and swipe to navigate.
          </p>

          {/* Birthday Countdown */}
          <BirthdayCountdown
            countdown={countdown}
            isBirthday={isBirthday}
            visible={visible}
          />
        </div>

        {/* 4. Download CV + 5. PDF Updated */}
        <div className="order-4 flex flex-col items-center gap-3 md:col-start-1 md:row-start-3 md:items-start">
          <a
            href="/Asher_Basco_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => {
              void play(undefined, event.nativeEvent);
            }}
            className={`inline-flex items-center justify-center rounded-lg border px-7 py-3 font-medium transition-all duration-300 ${
              theme === "default"
                ? "border-black hover:bg-black hover:text-white"
                : "border-white hover:bg-white hover:text-black"
            }`}
          >
            Download CV
          </a>

          <p
            className={`text-xs ${
              theme === "default" ? "text-gray-500" : "text-white/70"
            }`}
          >
            PDF • Updated 2026
          </p>
        </div>

        {/* 6. Availability Status */}
        <div
          className={`order-5 flex flex-col items-center gap-1.5 justify-self-center md:col-start-1 md:row-start-4 md:items-start md:justify-self-start ${
            theme === "default" ? "text-gray-600" : "text-white/80"
          }`}
        >
          <span
            className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
              theme === "default" ? "text-gray-400" : "text-white/60"
            }`}
          >
            Availability
          </span>

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">
              Open to freelance &amp; internship opportunities
            </span>
            <ArrowUpRight size={14} className="shrink-0 opacity-60" />
          </div>
        </div>

        {/* Introduction */}
        <p
          className={`order-6 mt-2 max-w-xl text-center text-base leading-relaxed md:col-start-1 md:row-start-5 md:text-left sm:text-lg ${
            theme === "default" ? "text-gray-600" : "text-white/90"
          }`}
        >
          I build web experiences that work seamlessly, feel effortless, and
          help bring ideas to life online.
        </p>
      </div>

      {/* What's New Modal */}
      <WhatsNewModal
        open={isWhatsNewOpen}
        onClose={() => setIsWhatsNewOpen(false)}
      />

      <DevThemeButtons
        themes={["default", "christmas", "newyear", "halloween", "birthday"]}
      />
    </section>
  );
}
