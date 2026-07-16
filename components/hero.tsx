import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowDown } from 'lucide-react'

export function Hero() {
  return (
    <section id="start" className="relative min-h-[100svh] w-full overflow-hidden">
      <Image
        src="/images/hero.png"
        alt="Fußballspieler in dramatischer Spielszene bei Flutlicht"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* Overlays for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/20 to-transparent" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-24">
        <div className="max-w-3xl">
          <p className="animate-fade-up text-sm font-medium uppercase tracking-[0.35em] text-muted-foreground">
            JR Visuals
          </p>
          <h1 className="mt-5 text-balance text-5xl font-semibold leading-[0.95] tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl">
            Sportfotografie, die Momente festhält.
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground md:text-xl">
            Emotionen. Leidenschaft. Erinnerungen. Fußballfotografie für Spieler, Vereine und Teams.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/#portfolio"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-base font-medium text-background transition-transform duration-300 hover:scale-[1.03]"
            >
              Portfolio ansehen
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/buchen"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background/40 px-7 py-3.5 text-base font-medium text-foreground backdrop-blur transition-colors duration-300 hover:bg-card"
            >
              Jetzt buchen
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">
          <ArrowDown className="size-4 animate-bounce" />
          Scrollen für mehr
        </div>
      </div>
    </section>
  )
}
