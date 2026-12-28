import { useEffect, useCallback } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export type GalleryCategory = 'elevations' | 'foundation' | 'concepts'

export type GalleryImage = {
  src: string
  alt: string
  category: GalleryCategory
  /** Use contain so edge branding stays fully visible in the tile. */
  fit?: 'cover' | 'contain'
}

export type GalleryFilter = 'all' | GalleryCategory

type WorkGalleryProps = {
  images: GalleryImage[]
  filter: GalleryFilter
  onFilterChange: (filter: GalleryFilter) => void
  activeIndex: number | null
  onOpen: (index: number) => void
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

const FILTERS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'elevations', label: 'Elevations' },
  { id: 'foundation', label: 'Foundation' },
  { id: 'concepts', label: 'Concepts' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}

export function WorkGallery({
  images,
  filter,
  onFilterChange,
  activeIndex,
  onOpen,
  onClose,
  onPrev,
  onNext,
}: WorkGalleryProps) {
  const reduceMotion = useReducedMotion()
  const open = activeIndex !== null
  const active = open ? images[activeIndex] : null

  const onKey = useCallback(
    (event: KeyboardEvent) => {
      if (!open) return
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onPrev()
      if (event.key === 'ArrowRight') onNext()
    },
    [open, onClose, onPrev, onNext],
  )

  useEffect(() => {
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onKey])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <>
      <div className="work__filters" role="tablist" aria-label="Gallery filters">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={filter === item.id}
            className={`work__filter${filter === item.id ? ' work__filter--active' : ''}`}
            onClick={() => onFilterChange(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="work__grid">
        {images.map((image, index) => (
          <motion.button
            type="button"
            className={`work__tile${image.fit === 'contain' ? ' work__tile--contain' : ''}`}
            key={`${image.category}-${image.src}`}
            onClick={() => onOpen(index)}
            aria-label={`View ${image.alt}`}
            initial={reduceMotion ? false : 'hidden'}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
              delay: reduceMotion ? 0 : 0.03 * (index % 6),
            }}
            variants={fadeUp}
          >
            <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
            <span className="work__tile-label" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
          </motion.button>
        ))}
      </div>

      {images.length === 0 && (
        <p className="work__empty">No images in this category yet.</p>
      )}

      {open && active && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          onClick={onClose}
        >
          <button type="button" className="lightbox__close" aria-label="Close" onClick={onClose}>
            ×
          </button>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation()
              onPrev()
            }}
          >
            ‹
          </button>
          <figure
            className="lightbox__figure"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={active.src} alt={active.alt} />
            <figcaption>
              {active.alt}
              <span>
                {activeIndex! + 1} / {images.length}
              </span>
            </figcaption>
          </figure>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation()
              onNext()
            }}
          >
            ›
          </button>
        </div>
      )}
    </>
  )
}
