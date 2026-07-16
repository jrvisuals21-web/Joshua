import type { Metadata } from 'next'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { BookingForm } from '@/components/booking-form'

export const metadata: Metadata = {
  title: 'Buchen',
  description:
    'Sende deine unverbindliche Buchungsanfrage an JR Visuals. Spielbegleitung und Spielerportraits für Fußballspieler, Vereine und Teams.',
}

export default async function BuchenPage({
  searchParams,
}: {
  searchParams: Promise<{ paket?: string }>
}) {
  const { paket } = await searchParams

  return (
    <>
      <SiteNav />
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-28 md:px-8 md:pt-36">
        <header className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary">Buchungsanfrage</p>
          <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight md:text-6xl">
            Sichere dir deinen Termin.
          </h1>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            Fülle das Formular aus und sende mir eine unverbindliche Anfrage. Ich melde mich innerhalb von 24 Stunden
            mit allen Details bei dir.
          </p>
        </header>

        <div className="mt-12">
          <BookingForm initialPackage={paket} />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
