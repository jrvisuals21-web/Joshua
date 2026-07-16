import Link from 'next/link'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/reveal'

const plans = [
  {
    name: 'Spielbegleitung',
    price: '25',
    unit: '€',
    note: 'Ohne Aufwärmen',
    features: ['Begleitung während des Spiels', 'Bearbeitete Highlight-Bilder', 'Digitale Auslieferung'],
    featured: false,
    href: '/buchen?paket=spielbegleitung',
  },
  {
    name: 'Spielbegleitung Plus',
    price: '30',
    unit: '€',
    note: 'Mit Aufwärmen',
    features: [
      'Begleitung inkl. Aufwärmphase',
      'Mehr Bilder & Perspektiven',
      'Bearbeitete Highlight-Bilder',
      'Digitale Auslieferung',
    ],
    featured: true,
    href: '/buchen?paket=spielbegleitung-plus',
  },
  {
    name: 'Anfahrt',
    price: '+5',
    unit: '€',
    note: 'Außerhalb meines Gebietes',
    features: ['Wird zum gewählten Paket addiert', 'Transparente Absprache', 'Nur bei längerer Anfahrt'],
    featured: false,
    href: '/buchen',
  },
]

export function Pricing() {
  return (
    <section id="preise" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary">Preise</p>
          <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight md:text-6xl">
            Faire Preise, klare Pakete.
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Keine versteckten Kosten. Wähle dein Paket und sende eine unverbindliche Anfrage.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 120}>
              <div
                className={cn(
                  'flex h-full flex-col rounded-3xl border p-8 transition-colors duration-300',
                  plan.featured
                    ? 'border-primary bg-card ring-1 ring-primary/40'
                    : 'border-border bg-card hover:border-muted-foreground/30',
                )}
              >
                {plan.featured && (
                  <span className="mb-4 inline-flex w-fit rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                    Beliebt
                  </span>
                )}
                <h3 className="text-xl font-semibold tracking-tight">{plan.name}</h3>
                <div className="mt-4 flex items-end gap-1">
                  <span className="text-5xl font-semibold tracking-tight">{plan.price}</span>
                  <span className="pb-1.5 text-2xl text-muted-foreground">{plan.unit}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{plan.note}</p>

                <ul className="mt-6 flex flex-1 flex-col gap-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={plan.href}
                  className={cn(
                    'mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-transform duration-300 hover:scale-[1.03]',
                    plan.featured
                      ? 'bg-primary text-primary-foreground'
                      : 'border border-border bg-transparent text-foreground hover:bg-background',
                  )}
                >
                  Jetzt buchen
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
