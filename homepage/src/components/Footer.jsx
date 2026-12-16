import React from 'react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Collection', href: '#watches', category: 'owned' },
  { label: 'Wishlist', href: '#watches', category: 'wishlist' },
  { label: 'Sold', href: '#watches', category: 'previous' },
  { label: 'About', href: '#journey' },
]

const year = new Date().getFullYear()

const Footer = ({ onSelectCategory }) => {
  return (
    <>
      {/* White strip between Brands and Footer */}
      <div className='bg-white py-1' />

      <footer className='bg-[#111315] text-white'>
        <div className='mx-auto grid max-w-300 px-6 py-12 md:grid-cols-2 md:py-16'>

          {/* Left: page links */}
          <nav aria-label='Footer' className='pb-10 md:pb-0 md:pr-12'>
            <ul className='flex flex-col items-start gap-2'>
              {links.map(({ label, href, category }) => (
                <li key={label}>
                  <a
                    href={href}
                    onClick={() => category && onSelectCategory?.(category)}
                    className='inline-block py-1 text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: credits. Its border is the thin white line. */}
          <div className='flex flex-col justify-center gap-3 border-t border-white pt-10 md:border-t-0 md:border-l md:pt-0 md:pl-12'>
            <p className='font-display text-2xl'>Watch Archive</p>
            <p>
              Made with <span role='img' aria-label='brain'>🧠</span> by Zaid Ahmed
            </p>
            <p className='text-sm text-white/70'>
              © {year} Zaid Ahmed. All rights reserved.
            </p>
            <p className='text-sm text-white/70'>
              Brand names are trademarks of their respective owners.
            </p>
          </div>

        </div>
      </footer>
    </>
  )
}

export default Footer