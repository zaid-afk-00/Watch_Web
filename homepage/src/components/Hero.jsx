import React from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ChevronDown } from "lucide-react";
import movement from "../assets/movement.mp4";

const Hero = () => {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const scale = useTransform(scrollY, [0, 600], [1, reduceMotion ? 1 : 1.1]);
  const overlay = useTransform(scrollY, [0, 600], [0.3, 0.75]);
  const titleOpacity = useTransform(scrollY, [0, 250], [1, 0]);
  const visibility = useTransform(titleOpacity, (v) =>
    v === 0 ? "hidden" : "visible"
  );

  return (
    <section className="relative -mt-4 h-[calc(100svh-4.75rem)]">
      {/* 500px taller than the hero, so the video has room to stay pinned */}
      <div className="absolute inset-x-0 top-0 h-[calc(100svh+26.5rem)]">
        <div className="sticky top-19 h-[calc(100svh-4.75rem)] overflow-hidden bg-black">
          <motion.video
            src={movement}
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
            style={{ scale }}
            className="h-full w-full object-cover"
          />

          {/* Darkens as you scroll */}
          <motion.div
            style={{ opacity: overlay }}
            className="pointer-events-none absolute inset-0 bg-black"
          />

          {/* Darkens the left side so the text stays readable */}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-black/60 to-transparent" />

          <div className="absolute inset-0 flex flex-col items-start justify-center px-6 text-white lg:px-20">
            <motion.div style={{ opacity: titleOpacity }}>
              <h1 className="text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl">
                Watch Archive
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-white/80 sm:text-lg">
                A record of every watch that found or will find my wrist
              </p>
            </motion.div>

            {/* Fades on its own, because a fading parent removes the blur */}
            <motion.a
              href="#explore"
              style={{ opacity: titleOpacity, visibility }}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_32px_rgba(0,0,0,0.25)] backdrop-blur-md transition-colors duration-300 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Dream Big
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;