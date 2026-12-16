import React from "react";

const links = [
  {
    label: "Collections",
    description: "The watches I own and wear today.",
    href: "#collections",
  },
  {
    label: "Wishlist",
    description: "The ones I'm hoping to add next.",
    href: "#wishlist",
  },
  {
    label: "Sold",
    description: "The ones that have found a new wrist.",
    href: "#sold",
  },
];

const Overview = () => {
  return (
    <div className="relative z-10 -mt-8 flex items-center min-h-150 rounded-3xl bg-[#111315] px-6 py-20">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            EXPLORE MY ARCHIVE
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">
            I've always been drawn to watches, for the craft inside them and the
            stories they pick up along the way. This archive holds mine: the
            pieces I own, the ones I'm after, and the ones I've parted with.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {links.map(({ label, description, href }) => (
            <div key={href}>
              <p className="mb-3 text-sm text-white/75">{description}</p>
              <a
                href={href}
                className="block w-full rounded-full border border-white bg-white px-8 py-4 text-center text-sm font-semibold uppercase tracking-widest text-[#111315] transition-colors duration-300 hover:bg-[#111315] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {label}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Overview;
