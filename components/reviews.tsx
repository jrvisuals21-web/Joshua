import { Star } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const reviews = [
  {
    quote: 'Hier entstehen bald die ersten Bewertungen. Dein Feedback nach dem Shooting findet hier seinen Platz.',
    name: 'Dein Name',
    role: 'Spieler / Verein',
  },
  {
    quote: 'Platz für die Erfahrung deines Teams. Wie war die Zusammenarbeit? Wie waren die Bilder?',
    name: 'Dein Team',
    role: 'Mannschaft',
  },
  {
    quote: 'Bald zu lesen: was Vereine und Spieler über die Zusammenarbeit mit JR Visuals sagen.',
    name: 'Dein Verein',
    role: 'Verein',
  },
]

export function Reviews() {
  return (
    <section className="border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary">Bewertungen</p>
          <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight md:text-6xl">
            Was Kunden sagen.
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Der Anfang ist gemacht – hier sammeln sich schon bald echte Stimmen von Spielern und Vereinen.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={i * 120}>
              <figure className="flex h-full flex-col rounded-3xl border border-border bg-card p-8">
                <div className="flex gap-1" aria-label="5 von 5 Sternen">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="size-4 fill-primary text-primary" />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 text-pretty leading-relaxed text-muted-foreground">
                  &ldquo;{r.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-5">
                  <div className="font-medium text-foreground">{r.name}</div>
                  <div className="text-sm text-muted-foreground">{r.role}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
