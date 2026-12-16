import cartier from '../assets/brands/catier.png'
import rolex from '../assets/brands/rolex.png'
import longines from '../assets/brands/longines.png'
import omega from '../assets/brands/omega.png'
import tissot from '../assets/brands/tissot.png'
import citizen from '../assets/brands/citizen.png'
import seiko from '../assets/brands/seiko.png'
import shaw from '../assets/brands/shaw.png'
import casio from '../assets/brands/casio.png'
import dwc from '../assets/brands/dwc.png'
import tagHeuer from '../assets/brands/tg.png'
import breitling from '../assets/brands/breitling.png'
import chopard from '../assets/brands/chopard.png'
import swatch from '../assets/brands/swatch.png'
import orient from '../assets/brands/orient.png'
import gshock from '../assets/brands/gshock.png'
import patek from '../assets/brands/pp.png'
import audemars from '../assets/brands/ap.png'
import tudor from '../assets/brands/tudor.png'
import titan from '../assets/brands/titan.png'
import timex from '../assets/brands/timex.png'

// Turns a dark or coloured logo pure white.
const WHITE = 'brightness-0 invert'

// Each logo has its own height, so wide and tall logos look equally large.
const brands = [
  { name: 'Cartier', logo: cartier, size: 'h-7 md:h-8' },
  { name: 'Rolex', logo: rolex, size: 'h-9 md:h-11', tone: WHITE },
  { name: 'TAG Heuer', logo: tagHeuer, size: 'h-4 md:h-4.5' },
  { name: 'Omega', logo: omega, size: 'h-8 md:h-10' },
  { name: 'Longines', logo: longines, size: 'h-6 md:h-7' },
  { name: 'Patek Philippe', logo: patek, size: 'h-10 md:h-12' },
  { name: 'Tissot', logo: tissot, size: 'h-3.5 md:h-4', tone: 'grayscale' },
  { name: 'Breitling', logo: breitling, size: 'h-9 md:h-11', tone: WHITE },
  { name: 'Titan', logo: titan, size: 'h-5 md:h-6', tone: WHITE },
  { name: 'Seiko', logo: seiko, size: 'h-7 md:h-8' },
  { name: 'Audemars Piguet', logo: audemars, size: 'h-6 md:h-7' },
  { name: 'G-Shock', logo: gshock, size: 'h-3.5 md:h-4', tone: WHITE },
  { name: 'Tudor', logo: tudor, size: 'h-9 md:h-11', tone: WHITE },
  { name: 'Citizen', logo: citizen, size: 'h-4 md:h-4.5' },
  { name: 'Chopard', logo: chopard, size: 'h-8 md:h-9' },
  { name: 'Orient', logo: orient, size: 'h-9 md:h-11', tone: WHITE },
  { name: 'Timex', logo: timex, size: 'h-3.5 md:h-4', tone: WHITE },
  { name: 'Shaw', logo: shaw, size: 'h-5 md:h-6', tone: WHITE },
  { name: 'Swatch', logo: swatch, size: 'h-4 md:h-5', tone: 'grayscale' },
  { name: 'Casio', logo: casio, size: 'h-3.5 md:h-4' },
  // This file has wide empty margins, so it is taller and pulled in.
  { name: 'DWC', logo: dwc, size: 'h-13 md:h-15 -mx-3 md:-mx-4', tone: WHITE },
]

function LogoRow({ duplicate = false }) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      className={`flex min-w-full shrink-0 animate-marquee items-center justify-around
        group-hover:[animation-play-state:paused]
        motion-reduce:shrink motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:gap-y-10
        ${duplicate ? 'motion-reduce:hidden' : ''}`}
    >
      {brands.map(({ name, logo, size, tone = '' }) => (
        <li key={name} className="shrink-0 px-6 md:px-8">
          <img
            src={logo}
            alt={duplicate ? '' : name}
            draggable="false"
            className={`w-auto max-w-none opacity-60 transition-opacity duration-300 hover:opacity-100 ${size} ${tone}`}
          />
        </li>
      ))}
    </ul>
  )
}

export default function BrandShowcase() {
  return (
    <section
      id="brands"
      aria-label="Watch brands"
      className="border-y border-white/10 bg-[#111315] py-4 md:py-5"
    >
      <div className="group flex overflow-hidden">
        <LogoRow />
        <LogoRow duplicate />
      </div>
    </section>
  )
}