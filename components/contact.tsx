'use client'

import { useState } from 'react'
import { Mail, ArrowRight, CheckCircle2 } from 'lucide-react'
import { InstagramIcon } from '@/components/icons'
import { Reveal } from '@/components/reveal'
import { submitContact } from '@/app/actions'

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')
    setError(null)
    const form = e.currentTarget
    const data = new FormData(form)
    const res = await submitContact({
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      message: String(data.get('message') ?? ''),
    })
    if (res.success) {
      setStatus('done')
      form.reset()
    } else {
      setStatus('error')
      setError(res.error ?? 'Es ist ein Fehler aufgetreten.')
    }
  }

  return (
    <section id="kontakt" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary">Kontakt</p>
          <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight md:text-6xl">
            Lass uns reden.
          </h2>
          <p className="mt-4 max-w-md text-pretty text-muted-foreground">
            Fragen, Ideen oder direkt eine Anfrage? Schreib mir – ich melde mich innerhalb von 24 Stunden.
          </p>

          <div className="mt-10 flex flex-col gap-4">
            <a
              href="mailto:jrvisuals@gmail.com"
              className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/50"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Mail className="size-5" />
              </span>
              <span>
                <span className="block text-sm text-muted-foreground">E-Mail</span>
                <span className="block font-medium text-foreground">jrvisuals@gmail.com</span>
              </span>
            </a>
            <a
              href="https://instagram.com/jr_visuals21"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/50"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                <InstagramIcon className="size-5" />
              </span>
              <span>
                <span className="block text-sm text-muted-foreground">Instagram</span>
                <span className="block font-medium text-foreground">@jr_visuals21</span>
              </span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          {status === 'done' ? (
            <div className="flex h-full min-h-64 flex-col items-center justify-center rounded-3xl border border-border bg-card p-10 text-center">
              <CheckCircle2 className="size-12 text-primary" />
              <h3 className="mt-5 text-2xl font-semibold tracking-tight">Nachricht gesendet</h3>
              <p className="mt-2 max-w-sm text-pretty text-muted-foreground">
                Vielen Dank für deine Nachricht. Ich melde mich so schnell wie möglich bei dir.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="rounded-3xl border border-border bg-card p-6 md:p-8">
              <div className="flex flex-col gap-5">
                <Field label="Name" name="name" placeholder="Dein Name" />
                <Field label="E-Mail" name="email" type="email" placeholder="deine@email.de" />
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-sm text-muted-foreground">
                    Nachricht
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Worum geht es?"
                    className="resize-none rounded-xl border border-input bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
                  />
                </div>
                {error && <p className="text-sm text-destructive">{error}</p>}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-medium text-primary-foreground transition-transform duration-300 hover:scale-[1.02] disabled:opacity-60"
                >
                  {status === 'loading' ? 'Wird gesendet…' : 'Nachricht senden'}
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  type = 'text',
  placeholder,
}: {
  label: string
  name: string
  type?: string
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
        required
        placeholder={placeholder}
        className="rounded-xl border border-input bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
      />
    </div>
  )
}
