import Link from 'next/link'
import { Mail } from 'lucide-react'
import { InstagramIcon } from '@/components/icons'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="max-w-sm">
            <Link href="/#start" className="text-xl font-semibold tracking-tight">
              JR<span className="text-primary">.</span>Visuals
            </Link>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Sportfotografie, die Momente festhält. Emotionen, Leidenschaft und Erinnerungen – eingefangen von
              Joshua Rathjens.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Navigation</h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              <li><Link href="/#portfolio" className="text-foreground transition-colors hover:text-primary">Portfolio</Link></li>
              <li><Link href="/#leistungen" className="text-foreground transition-colors hover:text-primary">Leistungen</Link></li>
              <li><Link href="/#preise" className="text-foreground transition-colors hover:text-primary">Preise</Link></li>
              <li><Link href="/buchen" className="text-foreground transition-colors hover:text-primary">Buchen</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Kontakt</h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              <li>
                <a href="mailto:jrvisuals@gmail.com" className="inline-flex items-center gap-2 text-foreground transition-colors hover:text-primary">
                  <Mail className="size-4" /> jrvisuals@gmail.com
                </a>
              </li>
              <li>
                <a href="https://instagram.com/jr_visuals21" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-foreground transition-colors hover:text-primary">
                  <InstagramIcon className="size-4" /> @jr_visuals21
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p>© 2026 JR Visuals</p>
          <div className="flex gap-6">
            <Link href="/impressum" className="transition-colors hover:text-foreground">Impressum</Link>
            <Link href="/datenschutz" className="transition-colors hover:text-foreground">Datenschutz</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
