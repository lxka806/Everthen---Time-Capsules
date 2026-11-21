import { useEffect, useState } from 'react'

// This is decorative/illustrative only. The real countdown page uses
// backend opening dates. This component does NOT read or imply user data.
const TARGET_OFFSETS = {
  days: '142',
  hours: '07',
  minutes: '34',
  seconds: '58',
}

export default function IllustrativeCountdown() {
  const [seconds, setSeconds] = useState(58)

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((s) => (s === 0 ? 59 : s - 1))
    }, 1000)
    return () => clearInterval(id)
  }, [])

  const units = [
    { label: 'DAYS', value: TARGET_OFFSETS.days },
    { label: 'HOURS', value: TARGET_OFFSETS.hours },
    { label: 'MINUTES', value: TARGET_OFFSETS.minutes },
    { label: 'SECONDS', value: String(seconds).padStart(2, '0') },
  ]

  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(184,154,106,0.18), transparent 65%)',
        }}
      />
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-hair bg-hair sm:grid-cols-4">
        {units.map((u) => (
          <div key={u.label} className="bg-ink-card px-6 py-8 text-center">
            <div className="font-serif text-4xl text-gold-light tabular-nums sm:text-5xl">
              {u.value}
            </div>
            <div className="mt-3 text-[10px] tracking-label text-cream-muted">{u.label}</div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-center text-[11px] uppercase tracking-label text-cream-muted">
        Illustrative preview
      </p>
    </div>
  )
}