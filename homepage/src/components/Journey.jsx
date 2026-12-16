import { motion } from 'motion/react'

const timeline = [
  {
    period: '2016',
    title: 'A new school',
    text: 'Switched schools, and the new one allowed wristwatches.',
  },
  {
    period: '2017~18',
    title: 'Part of the routine',
    text: 'Kept wearing watches through those years.',
  },
  {
    period: '2019~22',
    title: 'The pause',
    text: 'Stopped wearing watches.',
    paused: true,
  },
  {
    period: 'College',
    title: 'Back on the wrist',
    text: 'After joining college, started again, this time by saving pocket money.',
  },
  {
    period: 'Since then',
    title: 'A collection',
    text: 'Been collecting every year.',
  },
]

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.7, ease: 'easeOut' },
}

export default function Journey() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="bg-[#111315] py-20 lg:py-32"
    >
      <div className="mx-auto max-w-300 px-6">
        <motion.h2
          {...reveal}
          id="journey-heading"
          className="text-center font-bold text-5xl leading-tight text-white lg:text-4xl"
        >
          MY WATCH JOURNEY
        </motion.h2>

        <ol className="mt-12 lg:mt-20">
          {timeline.map((entry) => (
            <li
              key={entry.period}
              className="group grid lg:grid-cols-12 lg:gap-x-16"
            >
              {/* Desktop: period on the left. Mobile: period above the title. */}
              <motion.p
                {...reveal}
                className={`hidden font-display text-3xl leading-none lg:col-span-5 lg:block lg:text-right ${
                  entry.paused ? 'text-neutral-400' : 'text-white'
                }`}
              >
                {entry.period}
              </motion.p>

              {/* The line is solid while watches were worn, dashed for the pause. */}
              <div
                className={`relative border-l pb-12 pl-8 group-last:pb-0 lg:col-span-7 lg:pb-20 lg:pl-16 ${
                  entry.paused
                    ? 'border-dashed border-neutral-400/60'
                    : 'border-white/40'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 -left-1.75 size-3.25 rounded-full border lg:top-2 ${
                    entry.paused
                      ? 'border-neutral-400 bg-[#111315]'
                      : 'border-white bg-white'
                  }`}
                />
                <motion.div {...reveal}>
                  <p
                    className={`mb-3 font-display text-2xl leading-none lg:hidden ${
                      entry.paused ? 'text-neutral-400' : 'text-white'
                    }`}
                  >
                    {entry.period}
                  </p>
                  <h3 className="text-lg font-medium text-white">
                    {entry.title}
                  </h3>
                  <p className="mt-2 max-w-[48ch] leading-relaxed text-neutral-400">
                    {entry.text}
                  </p>
                </motion.div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}