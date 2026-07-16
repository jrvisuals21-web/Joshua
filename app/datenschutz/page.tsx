import type { Metadata } from 'next'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Datenschutz',
  description: 'Datenschutzerklärung von JR Visuals.',
}

export default function DatenschutzPage() {
  return (
    <>
      <SiteNav />
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-28 md:px-8 md:pt-36">
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Datenschutz</h1>
        <div className="mt-8 flex flex-col gap-6 leading-relaxed text-muted-foreground">
          <p>
            Der Schutz deiner persönlichen Daten ist mir wichtig. Über das Buchungs- und Kontaktformular übermittelte
            Angaben werden ausschließlich zur Bearbeitung deiner Anfrage verwendet und nicht an Dritte weitergegeben.
          </p>
          <div>
            <h2 className="font-medium text-foreground">Verantwortlicher</h2>
            <p className="mt-2">
              Joshua Rathjens · JR Visuals
              <br />
              E-Mail: jrvisuals@gmail.com
            </p>
          </div>
          <p className="text-sm">
            Dies ist eine Platzhalter-Datenschutzerklärung. Bitte ergänze sie vor Veröffentlichung um alle
            rechtlich erforderlichen Angaben (z. B. Hosting, Rechte der Betroffenen, Speicherdauer).
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
