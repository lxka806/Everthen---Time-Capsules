import { Link } from 'react-router-dom'
import Wordmark from '../brand/Wordmark'

const COLS = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', to: '/' },
      { label: 'How It Works', to: '/#how-it-works' },
      { label: 'Features', to: '/#features' },
      { label: 'About', to: '/#about' },
    ],
  },
  {
    title: 'Your Account',
    links: [
      { label: 'Login', to: '/login' },
      { label: 'Register', to: '/register' },
      { label: 'Dashboard', to: '/dashboard' },
    ],
  },
  {
    title: 'Information',
    links: [
      { label: 'Privacy & Security', to: '/#features' },
      { label: 'FAQ', to: '/#faq' },
    ],
  },
]

export default function LandingFooter() {
  return (
    <footer className="border-t border-hair bg-ink-soft">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Wordmark />
            <p className="mt-5 max-w-xs text-sm leading-7 text-cream-muted">
              Preserving today's moments for tomorrow's memories.
            </p>
          </div>
          {COLS.map((col) => (
            <div key={col.title}>
              <h3 className="text-[11px] font-medium uppercase tracking-label text-gold">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-sm text-cream-soft transition-colors hover:text-cream"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-hair pt-8 sm:flex-row sm:items-center">
          <p className="text-xs tracking-[0.2em] text-cream-muted">
            EVERTHEN © 2026 — SAVE TODAY. MEET TOMORROW.
          </p>
          <p className="text-xs text-cream-muted">A message to tomorrow.</p>
        </div>
      </div>
    </footer>
  )
}