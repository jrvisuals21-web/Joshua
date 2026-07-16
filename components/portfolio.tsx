'use client'

import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/reveal'

type Category = 'Alle' | 'Fußball' | 'Portrait' | 'Events'

interface Shot {
  src: string
  alt: string
  category: Exclude<Category, 'Alle'>
  tall?: boolean
}

const shots: Shot[] = [
  { src: '/images/real-matchday-1.jpg', alt: 'Junger Spieler im roten Trikot beim Spiel', category: 'Fußball', tall: true },
  { src: '/images/real-team-1.jpg', alt: 'Mannschaftskreis der Kilianer vor dem Anpfiff', category: 'Events', tall: true },
  { src: '/images/real-detail-1.jpg', alt: 'Trikot-Detail: MTV Dänischenhagen Nummer 5 mit Kapitänsbinde', category: 'Portrait', tall: true },
  { src: '/images/football-1.png', alt: 'Grätsche im Zweikampf auf dem Rasen', category: 'Fußball', tall: true },
  { src: '/images/portrait-1.png', alt: 'Spielerportrait mit Ball im Studio', category: 'Portrait' },
  { src: '/images/football-2.png', alt: 'Torjubel eines Fußballspielers', category: 'Fußball' },
  { src: '/images/event-1.png', alt: 'Mannschaftskreis vor dem Anpfiff', category: 'Events', tall: true },
  { src: '/images/portrait-2.png', alt: 'Portrait einer Fußballspielerin', category: 'Portrait' },
  { src: '/images/football-3.png', alt: 'Spieler beim Dribbling', category: 'Fußball' },
  { src: '/images/football-4.png', alt: 'Torwart im Hechtsprung', category: 'Fußball', tall: true },
  { src: '/images/event-2.png', alt: 'Mannschaft feiert mit Pokal', category: 'Events' },
  { src: '/images/portrait-3.png', alt: 'Schwar-Weiß Portrait eines Spielers', category: 'Portrait' },
]

const categories: Category[] = ['Alle', 'Fußball', 'Portrait', 'Events']

export function Portfolio() {
  const [active, setActive] = useState<Category>('Alle')
  const [lightbox, setLightbox] = useState<number | null>(null)

  const filtered = active === 'Alle' ? shots : shots.filter((s) => s.category === active)

  const close = useCallback(() => setLightbox(null), [])
  const prev = useCallback(
    () => setLightbox((i) => (i === null ? i : (i - 1 + filtered.length) % filtered.length)),
    [filtered.length],
  )
  const next = useCallback(
    () => setLightbox((i) => (i === null ? i : (i + 1) % filtered.length)),
    [filtered.length],
  )

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [lightbox, close, prev, next])

  return (
    <section id="portfolio" className="relative border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary">Portfolio</p>
            <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight md:text-6xl">
              Momente, die bleiben.
            </h2>
            <p className="mt-4 max-w-lg text-pretty text-muted-foreground">
              Eine Auswahl meiner Arbeit aus Spielen, Portraits und besonderen Momenten auf und neben dem Platz.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm transition-colors duration-300',
                  active === cat
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border text-muted-foreground hover:text-foreground',
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {filtered.map((shot, i) => (
            <Reveal key={shot.src} delay={(i % 3) * 90} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => setLightbox(i)}
                className="group relative block w-full overflow-hidden rounded-2xl bg-card"
              >
                <Image
                  src={shot.src || '/placeholder.svg'}
                  alt={shot.alt}
                  width={800}
                  height={shot.tall ? 1100 : 800}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="p-5 text-sm font-medium text-foreground">{shot.category}</span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && filtered[lightbox] && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-background/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Bildansicht"
          onClick={close}
        >
          <button
            type="button"
            aria-label="Schließen"
            onClick={close}
            className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full border border-border bg-card/60 text-foreground transition-colors hover:bg-card"
          >
            <X className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Vorheriges Bild"
            onClick={(e) => {
              e.stopPropagation()
              prev()
            }}
            className="absolute left-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/60 text-foreground transition-colors hover:bg-card md:left-6"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Nächstes Bild"
            onClick={(e) => {
              e.stopPropagation()
              next()
            }}
            className="absolute right-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/60 text-foreground transition-colors hover:bg-card md:right-6"
          >
            <ChevronRight className="size-5" />
          </button>

          <div className="relative max-h-[85vh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={filtered[lightbox].src || '/placeholder.svg'}
              alt={filtered[lightbox].alt}
              width={1400}
              height={1400}
              className="mx-auto h-auto max-h-[85vh] w-auto rounded-2xl object-contain"
            />
            <p className="mt-4 text-center text-sm text-muted-foreground">{filtered[lightbox].alt}</p>
          </div>
        </div>
      )}
    </section>
  )
}
