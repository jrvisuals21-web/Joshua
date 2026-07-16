'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/reveal'

const faqs = [
  {
    q: 'Wann bekomme ich meine Bilder?',
    a: 'In der Regel erhältst du deine bearbeiteten Bilder innerhalb weniger Tage nach dem Spiel oder Shooting – die genaue Lieferzeit besprechen wir direkt bei der Anfrage.',
  },
  {
    q: 'Wie läuft eine Buchung ab?',
    a: 'Du sendest über das Buchungsformular eine unverbindliche Anfrage mit deinen Spielinformationen. Ich melde mich innerhalb von 24 Stunden, wir klären alle Details und bestätigen den Termin.',
  },
  {
    q: 'Wie viele Bilder bekomme ich?',
    a: 'Die Anzahl hängt vom gewählten Paket und dem Spielverlauf ab. Du bekommst eine sorgfältig ausgewählte und bearbeitete Auswahl der besten Momente.',
  },
  {
    q: 'Darf ich die Bilder posten?',
    a: 'Ja. Du darfst deine Bilder auf Social Media teilen. Eine kurze Verlinkung von @jr_visuals21 freut mich und unterstützt meine Arbeit.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="border-t border-border py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary">FAQ</p>
          <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            Häufige Fragen.
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Noch offene Punkte? Schreib mir einfach – ich helfe dir gerne weiter.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="divide-y divide-border border-y border-border">
            {faqs.map((item, i) => {
              const isOpen = open === i
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-6 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-lg font-medium text-foreground">{item.q}</span>
                    <Plus
                      className={cn(
                        'size-5 shrink-0 text-primary transition-transform duration-300',
                        isOpen && 'rotate-45',
                      )}
                    />
                  </button>
                  <div
                    className={cn(
                      'grid transition-all duration-300',
                      isOpen ? 'grid-rows-[1fr] pb-6 opacity-100' : 'grid-rows-[0fr] opacity-0',
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">{item.a}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
