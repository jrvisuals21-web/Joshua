import Image from 'next/image'
import { Reveal } from '@/components/reveal'

const stats = [
  { value: '100%', label: 'Leidenschaft' },
  { value: '24h', label: 'Antwortzeit' },
  { value: '∞', label: 'Erinnerungen' },
]

export function About() {
  return (
    <section id="ueber-mich" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-card">
            <Image
              src="/images/photographer.png"
              alt="Joshua Rathjens, Sportfotograf hinter JR Visuals"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary">Über mich</p>
          <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            Hinter der Kamera: Joshua Rathjens.
          </h2>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            Ich bin Joshua Rathjens und spezialisiere mich auf Sportfotografie. Mein Ziel ist es, die Emotionen,
            Leidenschaft und besonderen Momente des Sports einzufangen. Jede Aufnahme soll eine Erinnerung schaffen.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-semibold tracking-tight md:text-4xl">{s.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
