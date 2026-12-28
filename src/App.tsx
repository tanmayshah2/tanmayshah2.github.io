import { useEffect, useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Logo } from './components/Logo'
import { SiteVideos, type SiteVideo } from './components/SiteVideos'
import {
  WorkGallery,
  type GalleryCategory,
  type GalleryFilter,
  type GalleryImage,
} from './components/WorkGallery'
import portrait from './assets/tanmay-shah-portrait.jpg'
import heroFront from './assets/hero-front-clear-v3.jpg'
import flyerBooking from './assets/nakoda-flyer-plot-booking.jpg'
import flyerSpecs from './assets/nakoda-flyer-specifications.jpg'
import instagramQr from './assets/nakodaassociates-instagram-qr.jpg'
import batch3Elevation1 from './assets/gallery/elevations/batch3-01.jpg'
import batch3Elevation2 from './assets/gallery/elevations/batch3-02.jpg'
import batch3Elevation3 from './assets/gallery/elevations/batch3-03.jpg'
import './App.css'

type GlobModule = { default: string }

function collectGallery(
  modules: Record<string, GlobModule>,
  category: GalleryCategory,
  label: string,
): GalleryImage[] {
  return Object.keys(modules)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((path, index) => ({
      src: modules[path].default,
      category,
      alt: `Nakoda Associates ${label} ${String(index + 1).padStart(2, '0')}`,
    }))
}

const elevationModules = import.meta.glob<GlobModule>(
  './assets/elevations/elevation-*.jpg',
  { eager: true },
)
const batchElevationModules = import.meta.glob<GlobModule>(
  './assets/gallery/elevations/batch2-*.jpg',
  { eager: true },
)
const foundationModules = import.meta.glob<GlobModule>(
  './assets/gallery/foundation/batch2-*.jpg',
  { eager: true },
)
const conceptModules = import.meta.glob<GlobModule>(
  './assets/gallery/concepts/batch2-*.jpg',
  { eager: true },
)

const GALLERY: GalleryImage[] = [
  ...collectGallery(elevationModules, 'elevations', 'elevation render'),
  ...collectGallery(batchElevationModules, 'elevations', 'elevation render'),
  {
    src: batch3Elevation1,
    category: 'elevations',
    alt: 'Elevation / concept render — classical multi-storey front',
    fit: 'contain',
  },
  {
    src: batch3Elevation2,
    category: 'elevations',
    alt: 'Elevation / concept render — arched classical front',
  },
  {
    src: batch3Elevation3,
    category: 'elevations',
    alt: 'Elevation / concept render — modern two-storey front',
  },
  ...collectGallery(foundationModules, 'foundation', 'foundation photo'),
  ...collectGallery(conceptModules, 'concepts', 'Ivory & Sage concept'),
]

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

const VIDEOS: SiteVideo[] = [
  {
    src: asset('videos/site-slab-rebar.mp4'),
    poster: asset('videos/site-slab-rebar.jpg'),
    title: 'Slab formwork',
    caption:
      'Site video of an upper slab with plywood formwork, a rebar grid, and white electrical conduits.',
  },
  {
    src: asset('videos/site-footings.mp4'),
    poster: asset('videos/site-footings.jpg'),
    title: 'Footings',
    caption:
      'Site video of concrete footings and column rebar cages in excavated foundation pits.',
  },
  {
    src: asset('videos/site-foundation-pits.mp4'),
    poster: asset('videos/site-foundation-pits.jpg'),
    title: 'Foundation pits',
    caption:
      'Site video of foundation pits with concrete footings, column cages, and formwork.',
  },
  {
    src: asset('videos/site-concrete-vibrate.mp4'),
    poster: asset('videos/site-concrete-vibrate.jpg'),
    title: 'Concrete footing',
    caption:
      'Site video of a worker levelling and vibrating wet concrete in a footing.',
  },
  {
    src: asset('videos/rebar-diagram.mp4'),
    poster: asset('videos/rebar-diagram.jpg'),
    title: 'Rebar layouts',
    caption:
      'Concept video of animated rebar layouts for a T-beam, column, and beam.',
    square: true,
  },
]

const NAV = [
  { href: '#about', label: 'About' },
  { href: '#offerings', label: 'Offerings' },
  { href: '#work', label: 'Our Work' },
  { href: '#videos', label: 'Videos' },
  { href: '#sizes', label: 'Sizes' },
  { href: '#contact', label: 'Contact' },
]

const OFFERINGS = [
  {
    title: 'Plot & House Booking',
    body: 'Secure your residential plot and home with guided booking from enquiry to handover.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1v-10.5Z" />
      </svg>
    ),
  },
  {
    title: 'Grey Box Structure',
    body: 'Solid structural shells built for lasting strength — ready for your finishing vision.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="4" width="18" height="16" rx="1" />
        <path d="M3 10h18M9 10v10M15 10v10" />
      </svg>
    ),
  },
  {
    title: 'Grey Box Structure Starting with 1300 sq ft',
    body: 'Thoughtful residential footprints that balance light, flow, and everyday living.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 20V8l8-5 8 5v12" />
        <path d="M9 20v-6h6v6" />
      </svg>
    ),
  },
  {
    title: 'For Residential',
    body: 'Homes designed for families — calm streets, usable spaces, premium presence.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 21V10l5-4 5 4v11" />
        <path d="M14 21V8l3-2.5L20 8v13" />
        <path d="M8 21v-5h2v5" />
      </svg>
    ),
  },
  {
    title: 'All Facilities',
    body: 'Practical amenities planned into the community so daily life feels complete.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="8" />
        <path d="m8.5 12 2.5 2.5L15.5 10" />
      </svg>
    ),
  },
  {
    title: 'Vastu Compliant',
    body: 'Layouts aligned with Vastu principles for balance, light, and wellbeing.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 3v18M3 12h18" />
        <circle cx="12" cy="12" r="8" />
      </svg>
    ),
  },
]

const SPECS = [
  {
    label: 'Quality Work',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 18h16M7 18 9 8l3 3 3-5 2 12" />
      </svg>
    ),
  },
  {
    label: 'Vastu Compliant',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 20 12 4l8 16H4Z" />
        <path d="m10 14 2 2 3-4" />
      </svg>
    ),
  },
  {
    label: 'Premium Finish',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M5 19h14M8 19 14 5l2 4 3-2-3 12" />
      </svg>
    ),
  },
]

const SIZES = [
  { value: '20 × 35', unit: 'Plot size' },
  { value: '20 × 30', unit: 'Plot size' },
  { value: '17 × 35', unit: 'Plot size' },
  { value: '40 × 30', unit: 'Plot size' },
  { value: '40 × 35', unit: 'Plot size' },
  { value: '25 × 35', unit: 'Plot size' },
]

const CONTACTS = [
  { name: 'Gunwant Shah', phone: '9827350425', role: 'Founder' },
  { name: 'Bharat Sharma', phone: '9074321126', role: 'Managing Director' },
  { name: 'Tanmay Shah', phone: '7415433775', role: 'Managing Director' },
]

/** Nakoda Associates Instagram profile. */
const INSTAGRAM_URL = 'https://www.instagram.com/nakodaassociates/'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
}

function App() {
  const reduceMotion = useReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('all')

  const filteredGallery = useMemo(
    () =>
      galleryFilter === 'all'
        ? GALLERY
        : GALLERY.filter((image) => image.category === galleryFilter),
    [galleryFilter],
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const motionProps = reduceMotion
    ? {}
    : {
        initial: 'hidden' as const,
        whileInView: 'show' as const,
        viewport: { once: true, amount: 0.25 },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
        variants: fadeUp,
      }

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className={`nav${scrolled || menuOpen ? ' nav--scrolled' : ''}`}>
        <a className="nav__brand" href="#top" onClick={closeMenu}>
          <Logo className="nav__mark" />
          <span className="nav__name">Nakoda Associates</span>
        </a>
        <ul className="nav__links">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
        <a className="nav__cta" href="#contact">
          Call us
        </a>
        <button
          className="nav__menu"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
        </button>
      </header>

      {menuOpen && (
        <nav className="nav__drawer" aria-label="Mobile">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a href="tel:7415433775" onClick={closeMenu}>
            Call Tanmay
          </a>
        </nav>
      )}

      <main id="top">
        <section className="hero" aria-label="Nakoda Associates">
          <div className="hero__media" aria-hidden="true">
            <img
              src={heroFront}
              alt=""
              fetchPriority="high"
            />
            <div className="hero__veil" />
          </div>
          <div className="hero__content">
            <motion.div
              className="hero__copy"
              initial={reduceMotion ? false : { opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hero__brand-row">
                <Logo className="hero__logo" />
                <div>
                  <h1 className="hero__brand">
                    Nakoda
                    <span className="hero__associates">Associates</span>
                  </h1>
                </div>
              </div>
              <p className="hero__tagline">We built your dream house</p>
              <p className="hero__support">
                Residential construction and plot booking led by Nakoda
                Associates — quality structure, Vastu-aligned homes near
                Nanakheda.
              </p>
              <div className="hero__actions">
                <a className="btn btn--gold" href="#offerings">
                  View offerings
                </a>
                <a className="btn btn--ghost" href="#contact">
                  Get in touch
                </a>
              </div>
            </motion.div>
          </div>
          <div className="hero__scroll" aria-hidden="true">
            <span>Scroll</span>
            <span className="hero__scroll-line" />
          </div>
        </section>

        <section id="about" className="section about">
          <div className="section__inner about__grid">
            <motion.div className="about__portrait-wrap" {...motionProps}>
              <div className="about__portrait-frame">
                <img
                  src={portrait}
                  alt="Tanmay Shah, civil engineer and owner of Nakoda Associates"
                />
                <span className="about__portrait-accent" aria-hidden="true" />
              </div>
              <p className="about__caption">Tanmay Shah · Civil Engineer</p>
            </motion.div>

            <motion.div className="about__body" {...motionProps} transition={{ ...(motionProps.transition || {}), delay: reduceMotion ? 0 : 0.12 }}>
              <p className="section__label">About</p>
              <h2 className="section__title">Built with engineering clarity</h2>
              <p>
                Tanmay Shah is a civil engineer and the force behind Nakoda
                Associates — a construction practice focused on residential
                plots, grey-box structures, and thoughtfully finished homes.
              </p>
              <p>
                From first site walk to final finish, the work is grounded in
                structural care, Vastu-aware planning, and a luxury aesthetic
                that still feels livable every day.
              </p>
              <div className="about__highlights">
                <div className="about__highlight">
                  <span className="about__dot" aria-hidden="true" />
                  <span>Civil engineering leadership on every build</span>
                </div>
                <div className="about__highlight">
                  <span className="about__dot" aria-hidden="true" />
                  <span>Plot & house booking with clear next steps</span>
                </div>
                <div className="about__highlight">
                  <span className="about__dot" aria-hidden="true" />
                  <span>Only 5 minutes from Nanakheda, Ujjain area</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="offerings" className="section offerings">
          <div className="section__inner">
            <motion.div {...motionProps}>
              <p className="section__label">What we offer</p>
              <h2 className="section__title">Homes shaped for living</h2>
              <p className="section__lead">
                Plot booking, residential construction, and finishes drawn from
                the Nakoda standard — solid structure, premium detail, complete
                facilities.
              </p>
            </motion.div>
            <div className="offerings__grid">
              {OFFERINGS.map((item, index) => (
                <motion.article
                  className="offering"
                  key={item.title}
                  {...motionProps}
                  transition={{
                    ...(motionProps.transition || {}),
                    delay: reduceMotion ? 0 : 0.06 * index,
                  }}
                >
                  <div className="offering__icon" aria-hidden="true">
                    {item.icon}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <div className="specs" aria-label="Specifications">
          <motion.div className="specs__panel" {...motionProps}>
            <p className="specs__heading">Specifications</p>
            <div className="specs__row">
              {SPECS.map((spec) => (
                <div className="spec-item" key={spec.label}>
                  {spec.icon}
                  <span>{spec.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <section id="work" className="section work">
          <div className="section__inner">
            <motion.div {...motionProps}>
              <p className="section__label">Our work</p>
              <h2 className="section__title">Projects & elevations</h2>
              <p className="section__lead">
                Elevation renders, foundation progress, and Ivory & Sage concept
                sheets from Nakoda Associates — filter the gallery, then open any
                image for a closer look.
              </p>
            </motion.div>
            <WorkGallery
              images={filteredGallery}
              filter={galleryFilter}
              onFilterChange={(next) => {
                setGalleryFilter(next)
                setLightboxIndex(null)
              }}
              activeIndex={lightboxIndex}
              onOpen={setLightboxIndex}
              onClose={() => setLightboxIndex(null)}
              onPrev={() =>
                setLightboxIndex((i) =>
                  i === null || filteredGallery.length === 0
                    ? 0
                    : (i + filteredGallery.length - 1) % filteredGallery.length,
                )
              }
              onNext={() =>
                setLightboxIndex((i) =>
                  i === null || filteredGallery.length === 0
                    ? 0
                    : (i + 1) % filteredGallery.length,
                )
              }
            />
          </div>
        </section>

        <section id="videos" className="section videos">
          <div className="section__inner">
            <motion.div {...motionProps}>
              <p className="section__label">Site videos</p>
              <h2 className="section__title">Work in progress</h2>
              <p className="section__lead">
                Foundation and slab footage, plus a concept animation of rebar
                layouts. Press play on any clip.
              </p>
            </motion.div>
            <SiteVideos videos={VIDEOS} />
          </div>
        </section>

        <section id="sizes" className="section sizes">
          <div className="section__inner">
            <motion.div {...motionProps}>
              <p className="section__label">Sizes & projects</p>
              <h2 className="section__title">Plot sizes ready to book</h2>
              <p className="section__lead">
                Flexible residential footprints — Grey Box Structure Starting
                with 1300 sq ft — choose the proportion that fits your family
                and finish.
              </p>
            </motion.div>
            <div className="sizes__grid">
              {SIZES.map((size, index) => (
                <motion.div
                  className="size-card"
                  key={size.value}
                  {...motionProps}
                  transition={{
                    ...(motionProps.transition || {}),
                    delay: reduceMotion ? 0 : 0.08 * index,
                  }}
                >
                  <p className="size-card__label">Size</p>
                  <p className="size-card__value">{size.value}</p>
                  <span className="size-card__unit">{size.unit}</span>
                </motion.div>
              ))}
            </div>
            <p className="sizes__note">
              <span>
                <strong>Grey Box Structure Starting with 1300 sq ft</strong>
              </span>
              <span>
                Location: <strong>5 minutes from Nanakheda</strong>
              </span>
            </p>
            <div className="sizes__flyer">
              <figure>
                <img
                  src={flyerBooking}
                  alt="Nakoda Associates flyer — plot and house booking with available sizes"
                />
                <figcaption>Plot & house booking</figcaption>
              </figure>
              <figure>
                <img
                  src={flyerSpecs}
                  alt="Nakoda Associates flyer — grey box structure, residential specs, and contacts"
                />
                <figcaption>Specifications overview</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact">
          <div className="section__inner">
            <motion.div {...motionProps}>
              <p className="section__label">Contact</p>
              <h2 className="section__title">Talk to the team</h2>
              <p className="section__lead">
                Reach Nakoda Associates for plot booking, site visits, and
                residential construction enquiries.
              </p>
            </motion.div>
            <div className="contact__list">
              {CONTACTS.map((person, index) => (
                <motion.a
                  className="contact-card"
                  key={person.phone}
                  href={`tel:${person.phone}`}
                  {...motionProps}
                  transition={{
                    ...(motionProps.transition || {}),
                    delay: reduceMotion ? 0 : 0.08 * index,
                  }}
                >
                  <div>
                    <p className="contact-card__name">{person.name}</p>
                    <span className="contact-card__role">{person.role}</span>
                  </div>
                  <span className="contact-card__phone">{person.phone}</span>
                </motion.a>
              ))}
            </div>
            <p className="contact__location">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <span>
                Only 5 minutes from Nanakheda — Ujjain area. Call to schedule a
                visit and walk the plots in person.
              </span>
            </p>
            <div className="contact__instagram">
              <a
                className="contact__social"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
                <span>Instagram</span>
              </a>
              <a
                className="contact__qr"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={instagramQr}
                  alt="Instagram QR code for @NAKODAASSOCIATES"
                  width={220}
                  height={216}
                />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__inner">
          <span>
            <strong>Nakoda Associates</strong> · We built your dream house
          </span>
          <div className="footer__meta">
            <a
              className="footer__social"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <span>© {new Date().getFullYear()} Tanmay Shah</span>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
