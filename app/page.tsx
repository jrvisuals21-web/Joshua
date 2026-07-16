import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { Portfolio } from '@/components/portfolio'
import { Services } from '@/components/services'
import { Pricing } from '@/components/pricing'
import { About } from '@/components/about'
import { Reviews } from '@/components/reviews'
import { Faq } from '@/components/faq'
import { Contact } from '@/components/contact'
import { SiteFooter } from '@/components/site-footer'
import { Reveal } from '@/components/reveal'

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Portfolio />
        <Services />
        <Pricing />
        <About />

        {/* CTA band */}
        <section className="relative overflow-hidden border-t border-border">
          <Image
            src="/images/cta.png"
            alt="Leeres Stadion bei Flutlicht in der Nacht"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-background/80" />
          <div className="relative mx-auto max-w-4xl px-5 py-28 text-center md:px-8 md:py-36">
            <Reveal>
              <h2 className="text-balance text-4xl font-semibold tracking-tight md:text-6xl">
                Bereit für dein nächstes Highlight?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-pretty text-lg text-muted-foreground">
                Sende jetzt deine unverbindliche Buchungsanfrage. Ich melde mich innerhalb von 24 Stunden.
              </p>
              <Link
                href="/buchen"
                className="group mt-9 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-medium text-primary-foreground transition-transform duration-300 hover:scale-[1.03]"
              >
                Jetzt buchen
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </section>

        <Reviews />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
