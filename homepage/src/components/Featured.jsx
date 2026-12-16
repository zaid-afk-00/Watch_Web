import { motion, useReducedMotion } from "motion/react";
import { manta, havelock, g5600, terra } from "../assets";

// Edit titles, descriptions and images here.
const featured = [
  {
    title: "Recent addition",
    description: "The newest watch to join the collection.",
    image: manta,
  },
  {
    title: "Most worn",
    description: "The one I reach for most often.",
    image: havelock,
  },
  {
    title: "Special",
    description: "A piece unique than the rest.",
    image: terra,
  },
  {
    title: "Digital",
    description: "Square, simple, and almost impossible to kill.",
    image: g5600,
  },
];

export default function Featured() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="bg-white py-20 text-black sm:py-28"
    >
      <div className="mx-auto w-full max-w-450 px-6 lg:px-10">
        <h2
          id="featured-heading"
          className="text-center text-3xl font-bold tracking-tight sm:text-4xl"
        >
          FEATURED WATCHES
        </h2>

        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map(({ title, description, image }, index) => (
            <motion.li
              key={title}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group overflow-hidden rounded-3xl border border-neutral-200"
            >
              <div className="aspect-4/5 overflow-hidden bg-neutral-100">
                <img
                  src={image}
                  alt={`${title} watch`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-base text-neutral-600">{description}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}