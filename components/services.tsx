import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const services = [
  {
    n: '01',
    title: 'Spielbegleitung',
    desc: 'Professionelle Bilder während eines kompletten Fußballspiels – von den ersten Zweikämpfen bis zum Schlusspfiff.',
    img: '/images/football-1.png',
  },
  {
    n: '02',
    title: 'Spielerportraits',
    desc: 'Hochwertige Einzelbilder, die deine Persönlichkeit und deinen Charakter als Spieler in Szene setzen.',
    img: '/images/portrait-1.png',
  },
  {
    n: '03',
    title: 'Teamfotografie',
    desc: 'Mannschaftsbilder und Vereinscontent, der euren Zusammenhalt und eure Identität sichtbar macht.',
    img: '/images/event-2.png',
  },
]

export function Services() {
  return (
    <section id="leistungen" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary">Leistungen</p>
          <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight md:text-6xl">
            Was ich für dich einfange.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 120}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={s.img || '/placeholder.svg'}
                    alt={s.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 text-sm font-medium text-muted-foreground">{s.n}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-2xl font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-3 flex-1 text-pretty leading-relaxed text-muted-foreground">{s.desc}</p>
                  <Link
                    href="/buchen"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-foreground"
                  >
                    Anfrage senden
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
