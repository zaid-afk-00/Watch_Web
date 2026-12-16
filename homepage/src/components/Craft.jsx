import { motion, useReducedMotion } from "motion/react";
import balanceVideo from "../assets/balance.mp4";
import omegaMoon from "../assets/omega_moon.jpg";

// Fade and rise, once per element.
const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.7, ease: "easeOut" },
};

const reasons = [
  {
    title: "The heartbeat",
    text: "There is a mechanical masterpiece inside each one. The ticking balance wheel reminds me of a beating heart: if it stops, the watch stops.",
    video: balanceVideo,
    alt: "Balance wheel swinging back and forth inside a mechanical watch",
  },
  {
    title: "History I can wear",
    text: "Watches have gone deep underwater, into cockpits and to the Moon. Wearing one feels like a small link to those stories.",
    image: omegaMoon,
    alt: "Omega Moonwatch",
    mediaOnRight: true,
  },
];

export default function Craft() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="craft"
      aria-labelledby="craft-heading"
      className="bg-white py-20 lg:py-32"
    >
      <div className="mx-auto max-w-300 px-6">
        <motion.h2
          {...reveal}
          id="craft-heading"
          className="text-center font-bold text-5xl leading-tight text-[#111315] lg:text-4xl"
        >
          LOVE FOR THE CRAFT
        </motion.h2>

        <div className="mt-12 space-y-20 lg:mt-20 lg:space-y-32">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-20"
            >
              {/* On phones the card always comes first, then its text. */}
              <motion.div
                {...reveal}
                className={`aspect-square overflow-hidden rounded-3xl bg-neutral-100 ${
                  reason.mediaOnRight ? "md:order-last" : ""
                }`}
              >
                {reason.video ? (
                  // Reduced motion: no autoplay, play controls instead.
                  <video
                    src={reason.video}
                    aria-label={reason.alt}
                    autoPlay={!reduceMotion}
                    controls={Boolean(reduceMotion)}
                    loop
                    muted
                    playsInline
                    className="size-full object-cover"
                  />
                ) : (
                  <img
                    src={reason.image}
                    alt={reason.alt}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                )}
              </motion.div>

              <motion.div {...reveal}>
                <h3 className="font-display font-semibold text-4xl text-[#111315] lg:text-5xl">
                  {reason.title}
                </h3>
                <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-neutral-600 lg:text-xl lg:leading-relaxed">
                  {reason.text}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
