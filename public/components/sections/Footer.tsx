"use client";

import Link from "next/link";
import { ShieldAlert, AudioLines, ArrowUpRight, Heart } from "lucide-react";
import { useSound } from "@pipiu/next";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { play } = useSound("open");

  return (
    <footer className="border-t bg-white py-10 text-center">
      <div className="mx-auto max-w-4xl px-6">
        {/* Pipiu Appreciation */}
        <div className="mx-auto mb-10 max-w-2xl">
          <div className="group rounded-2xl border border-gray-200 bg-gray-50/70 p-5 text-left transition-all duration-300 hover:border-gray-300 hover:bg-gray-50 sm:p-6">
            <div className="flex items-start gap-4">
              {/* Icon */}
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-700 transition-transform duration-300 group-hover:scale-105">
                <AudioLines size={21} />
              </div>

              {/* Content */}
              <div className="min-w-0 flex-1">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-gray-400">
                    Special Thanks
                  </span>
                  <Heart
                    size={12}
                    className="text-rose-400"
                    fill="currentColor"
                  />
                </div>

                <h3 className="text-base font-bold text-gray-900">
                  A heartfelt appreciation for Pipiu.
                </h3>

                <p className="mt-1.5 text-sm leading-relaxed text-gray-500">
                  Special thanks to{" "}
                  <span className="font-semibold text-gray-800">
                    Allen Labrague
                  </span>{" "}
                  for creating Pipiu, the sound library behind the little
                  interactions that bring this portfolio to life.
                </p>

                <a
                  href="https://pipiu.madebyallen.fun/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(event) => {
                    void play(undefined, event.nativeEvent);
                  }}
                  className="group/link mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-gray-800 transition-colors hover:text-black"
                >
                  Explore Pipiu
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer Row */}
        <div className="flex flex-col items-center justify-center gap-4 md:flex-row md:gap-8">
          <p className="text-sm text-gray-500">
            © {currentYear}{" "}
            <span className="font-semibold text-black">Asher Basco</span>. All
            rights reserved.
          </p>

          <Link
            href="/terms"
            onClick={(event) => {
              void play(undefined, event.nativeEvent);
            }}
            className="text-sm font-medium text-indigo-600 underline underline-offset-4 transition-colors hover:text-indigo-800"
          >
            Terms & Licensing
          </Link>
        </div>

        {/* Proprietary Warning Section */}
        <div className="mt-6 flex flex-col items-center gap-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-red-50 px-3 py-1 text-[10px] font-bold uppercase tracking-tighter text-red-700">
            <ShieldAlert className="h-3 w-3" />
            Proprietary Architecture - No Unauthorized Copying
          </div>

          <p className="max-w-xl text-[10px] leading-relaxed text-gray-400">
            Legal Notice: This website’s source code, layout, and logic are
            protected under international copyright law. Unauthorized
            reproduction, cloning, or distribution will be treated as a legal
            violation.
          </p>
        </div>
      </div>
    </footer>
  );
}
