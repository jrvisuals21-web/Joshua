'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, ArrowLeft } from 'lucide-react'
import { cn } from '@/lib/utils'
import { submitBooking } from '@/app/actions'

const packages = [
  { id: 'spielbegleitung', label: 'Spielbegleitung', price: '25 €', note: 'Ohne Aufwärmen' },
  { id: 'spielbegleitung-plus', label: 'Spielbegleitung Plus', price: '30 €', note: 'Mit Aufwärmen' },
]

export function BookingForm({ initialPackage }: { initialPackage?: string }) {
  const [selected, setSelected] = useState(
    packages.some((p) => p.id === initialPackage) ? initialPackage! : packages[0].id,
  )
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')
    setError(null)
    const data = new FormData(e.currentTarget)
    const res = await submitBooking({
      firstName: String(data.get('firstName') ?? ''),
      lastName: String(data.get('lastName') ?? ''),
      email: String(data.get('email') ?? ''),
      phone: String(data.get('phone') ?? ''),
      instagram: String(data.get('instagram') ?? ''),
      club: String(data.get('club') ?? ''),
      opponent: String(data.get('opponent') ?? ''),
      location: String(data.get('location') ?? ''),
      date: String(data.get('date') ?? ''),
      kickoff: String(data.get('kickoff') ?? ''),
      packageChoice: selected,
      message: String(data.get('message') ?? ''),
    })
    if (res.success) {
      setStatus('done')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      setStatus('error')
      setError(res.error ?? 'Es ist ein Fehler aufgetreten.')
    }
  }

  if (status === 'done') {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-border bg-card p-10 text-center md:p-16">
        <CheckCircle2 className="size-14 text-primary" />
        <h2 className="mt-6 text-3xl font-semibold tracking-tight md:text-4xl">Anfrage gesendet</h2>
        <p className="mt-4 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
          Vielen Dank für deine Anfrage. Ich melde mich innerhalb von 24 Stunden bei dir.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-background"
        >
          <ArrowLeft className="size-4" />
          Zurück zur Startseite
        </Link>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-10">
      {/* Package selection */}
      <fieldset>
        <legend className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Paket</legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {packages.map((p) => (
            <label
              key={p.id}
              className={cn(
                'flex cursor-pointer items-start justify-between gap-3 rounded-2xl border p-5 transition-colors',
                selected === p.id ? 'border-primary bg-primary/5' : 'border-border bg-card hover:border-muted-foreground/40',
              )}
            >
              <span>
                <span className="block font-medium text-foreground">{p.label}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{p.note}</span>
              </span>
              <span className="flex items-center gap-3">
                <span className="font-semibold text-foreground">{p.price}</span>
                <input
                  type="radio"
                  name="package"
                  value={p.id}
                  checked={selected === p.id}
                  onChange={() => setSelected(p.id)}
                  className="size-4 accent-[var(--primary)]"
                />
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Personal data */}
      <fieldset>
        <legend className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Persönliche Daten</legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="Vorname" name="firstName" required />
          <Field label="Nachname" name="lastName" required />
          <Field label="E-Mail" name="email" type="email" required />
          <Field label="Telefonnummer" name="phone" type="tel" required />
          <div className="sm:col-span-2">
            <Field label="Instagram (optional)" name="instagram" placeholder="@deinname" />
          </div>
        </div>
      </fieldset>

      {/* Match data */}
      <fieldset>
        <legend className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Spielinformationen</legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="Verein" name="club" required />
          <Field label="Gegner" name="opponent" required />
          <div className="sm:col-span-2">
            <Field label="Spielort" name="location" required />
          </div>
          <Field label="Datum" name="date" type="date" required />
          <Field label="Anstoßzeit" name="kickoff" type="time" required />
        </div>
      </fieldset>

      {/* Message */}
      <fieldset>
        <legend className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Nachricht</legend>
        <div className="mt-4 flex flex-col gap-2">
          <textarea
            name="message"
            rows={5}
            placeholder="Gibt es etwas, das ich wissen sollte?"
            className="resize-none rounded-xl border border-input bg-card px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
          />
        </div>
      </fieldset>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="flex flex-col gap-4">
        <p className="text-sm text-muted-foreground">
          Hinweis: Dies ist eine unverbindliche Buchungsanfrage. Es erfolgt keine direkte Zahlung.
        </p>
        <button
          type="submit"
          disabled={status === 'loading'}
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-medium text-primary-foreground transition-transform duration-300 hover:scale-[1.02] disabled:opacity-60"
        >
          {status === 'loading' ? 'Wird gesendet…' : 'Anfrage absenden'}
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>
    </form>
  )
}

function Field({
  label,
  name,
  type = 'text',
  required,
  placeholder,
}: {
  label: string
  name: string
  type?: string
  required?: boolean
  placeholder?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm text-muted-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="rounded-xl border border-input bg-card px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary [color-scheme:dark]"
      />
    </div>
  )
}
