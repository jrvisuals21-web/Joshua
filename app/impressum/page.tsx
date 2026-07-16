import type { Metadata } from 'next'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Impressum',
  description: 'Impressum von JR Visuals — Joshua Rathjens.',
}

export default function ImpressumPage() {
  return (
    <>
      <SiteNav />
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-28 md:px-8 md:pt-36">
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Impressum</h1>
        <div className="mt-8 flex flex-col gap-6 leading-relaxed text-muted-foreground">
          <div>
            <h2 className="font-medium text-foreground">Angaben gemäß § 5 TMG</h2>
            <p className="mt-2">
              Joshua Rathjens
              <br />
              JR Visuals
            </p>
          </div>
          <div>
            <h2 className="font-medium text-foreground">Kontakt</h2>
            <p className="mt-2">
              E-Mail: jrvisuals@gmail.com
              <br />
              Instagram: @jr_visuals21
            </p>
          </div>
          <p className="text-sm">
            Bitte ergänze hier deine vollständige Anschrift und ggf. weitere gesetzlich erforderliche Angaben.
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
