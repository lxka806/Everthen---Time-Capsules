import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  Lock,
  Image as ImageIcon,
  Video,
  ExternalLink,
  Trash2,
  Clock,
  Calendar,
} from 'lucide-react'
import API, { getMediaUrl } from '../services/api'

/* ---------- helpers ---------- */

function formatDate(value) {
  if (!value) return '—'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return '—'
  return d.toLocaleString(undefined, {
    dateStyle: 'long',
    timeStyle: 'short',
  })
}

function formatDayMonth(value) {
  if (!value) return { day: '—', month: '—', year: '—' }
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return { day: '—', month: '—', year: '—' }
  return {
    day: d.toLocaleDateString(undefined, { day: '2-digit' }),
    month: d.toLocaleDateString(undefined, { month: 'short' }).toUpperCase(),
    year: d.getFullYear(),
  }
}

/* ---------- small presentational pieces ---------- */

function StatusPill({ locked }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-medium uppercase tracking-label ${
        locked
          ? 'border-gold/40 text-gold'
          : 'border-success/50 text-[#9DBBA8]'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          locked ? 'bg-gold' : 'bg-[#9DBBA8]'
        }`}
        aria-hidden
      />
      {locked ? 'Still sealed' : 'Opened'}
    </span>
  )
}

function SectionHeading({ icon: Icon, children }) {
  return (
    <h2 className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-label text-gold">
      <Icon size={14} aria-hidden />
      {children}
    </h2>
  )
}

/* ---------- page ---------- */

export default function CapsuleDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [capsule, setCapsule] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deleting, setDeleting] = useState(false)

  /* --- preserved data-loading flow (identical logic) --- */
  useEffect(() => {
    let isCurrent = true
    async function loadCapsule() {
      try {
        const { data: listData } = await API.get('/messages')
        const summary = listData.letters.find((letter) => letter._id === id)
        if (!summary) {
          if (isCurrent) setError('Capsule not found.')
          return
        }
        if (summary.message === null) {
          if (isCurrent) setCapsule(summary)
          return
        }
        const { data } = await API.get(`/messages/${id}`)
        if (isCurrent) setCapsule(data.letter)
      } catch (requestError) {
        if (isCurrent)
          setError(
            requestError.response?.data?.message || 'Could not load this capsule.'
          )
      } finally {
        if (isCurrent) setLoading(false)
      }
    }

    loadCapsule()
    return () => {
      isCurrent = false
    }
  }, [id])

  async function handleDelete() {
    if (!window.confirm('Delete this capsule permanently?')) return
    setDeleting(true)
    setError('')
    try {
      await API.delete(`/messages/${id}`)
      navigate('/dashboard', { replace: true })
    } catch (requestError) {
      setError(
        requestError.response?.data?.message || 'Could not delete this capsule.'
      )
      setDeleting(false)
    }
  }

  // Server is the source of truth: message === null means locked.
  const isLocked = capsule && capsule.message === null

  return (
    <main className="min-h-screen bg-ink text-cream">
      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
        {/* Back link */}
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-label text-cream-muted transition-colors hover:text-cream-soft"
        >
          <ArrowLeft size={14} />
          Back to dashboard
        </Link>

        {/* Loading */}
        {loading && (
          <div className="mt-16 space-y-6" role="status" aria-live="polite">
            <div className="h-3 w-28 animate-pulse rounded bg-ink-card" />
            <div className="h-12 w-3/4 animate-pulse rounded bg-ink-card" />
            <div className="h-64 animate-pulse rounded-2xl bg-ink-card" />
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div
            className="mt-10 rounded-2xl border border-warning/40 bg-warning/10 p-6 text-sm text-cream"
            role="alert"
          >
            <p className="font-medium text-warning">Something went wrong</p>
            <p className="mt-1 text-cream-soft">{error}</p>
          </div>
        )}

        {/* Content */}
        {!loading && capsule && (
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10"
          >
            {/* Header */}
            <header>
              <StatusPill locked={isLocked} />
              <h1 className="mt-6 font-serif text-4xl leading-[1.05] text-cream sm:text-6xl">
                {capsule.title}
              </h1>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] text-cream-muted">
                <span className="inline-flex items-center gap-2">
                  <Calendar size={13} className="text-gold/70" aria-hidden />
                  Created {formatDate(capsule.startTime)}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock size={13} className="text-gold/70" aria-hidden />
                  {isLocked ? 'Opens' : 'Opened'} {formatDate(capsule.openTime)}
                </span>
              </div>
            </header>

            {/* Divider */}
            <div className="mt-10 h-px w-full bg-hair" />

            {/* Body */}
            <div className="mt-10">
              {isLocked ? <LockedState capsule={capsule} /> : <UnlockedState capsule={capsule} />}
            </div>

            {/* Danger zone */}
            <div className="mt-16 flex items-center justify-between gap-4 rounded-2xl border border-hair bg-ink-soft p-5">
              <div>
                <p className="text-sm font-medium text-cream">Delete this capsule</p>
                <p className="mt-1 text-[12px] text-cream-muted">
                  This action cannot be undone.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="inline-flex items-center gap-2 rounded-full border border-warning/40 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-warning transition-colors hover:bg-warning/10 disabled:opacity-60"
              >
                <Trash2 size={13} aria-hidden />
                {deleting ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          </motion.article>
        )}
      </div>
    </main>
  )
}

/* ---------- Locked state ---------- */

function LockedState({ capsule }) {
  const { day, month, year } = formatDayMonth(capsule.openTime)
  const created = new Date(capsule.startTime)
  const opens = new Date(capsule.openTime)
  const now = new Date()

  // Progress: from created → opens. Purely visual; server still decides unlocking.
  let progress = 0
  if (
    !Number.isNaN(created.getTime()) &&
    !Number.isNaN(opens.getTime()) &&
    opens > created
  ) {
    const total = opens - created
    const elapsed = Math.min(Math.max(now - created, 0), total)
    progress = Math.round((elapsed / total) * 100)
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-hair bg-ink-card p-8 sm:p-12">
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(184,154,106,0.18), transparent 60%)',
        }}
      />

      <div className="relative flex flex-col items-center text-center">
        {/* Seal illustration */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex h-28 w-28 items-center justify-center rounded-full border border-gold/40 bg-ink-soft"
        >
          <div
            aria-hidden
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(184,154,106,0.35), transparent 65%)',
            }}
          />
          <Lock size={40} className="relative text-gold" aria-hidden />
        </motion.div>

        <p className="mt-8 text-[11px] font-medium uppercase tracking-label text-gold">
          Sealed
        </p>
        <h2 className="mt-4 font-serif text-3xl leading-tight text-cream sm:text-4xl">
          This memory is waiting for its moment.
        </h2>
        <p className="mt-4 max-w-md text-[14px] leading-7 text-cream-soft">
          The capsule will become available when the time comes. Until then, its
          contents remain sealed.
        </p>

        {/* Opening date panel */}
        <div className="mt-10 flex items-center gap-6 rounded-2xl border border-hair bg-ink-soft px-8 py-6">
          <div className="text-center">
            <div className="font-serif text-5xl leading-none text-gold-light">
              {day}
            </div>
            <div className="mt-2 text-[10px] tracking-label text-cream-muted">
              {month}
            </div>
          </div>
          <div className="h-14 w-px bg-hair" />
          <div className="text-left">
            <div className="text-[10px] uppercase tracking-label text-cream-muted">
              Opens
            </div>
            <div className="mt-1 font-serif text-lg text-cream">{year}</div>
            <div className="text-[12px] text-cream-soft">
              {formatDate(capsule.openTime)}
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="mt-10 w-full max-w-md">
          <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-label text-cream-muted">
            <span>Sealed</span>
            <span>{progress}%</span>
            <span>Opening</span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-ink">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gold"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- Unlocked state ---------- */

function MediaGallery({ photos = [], videos = [] }) {
  const hasPhotos = photos.length > 0
  const hasVideos = videos.length > 0
  if (!hasPhotos && !hasVideos) return null

  return (
    <div className="mt-12 space-y-12">
      {hasPhotos && (
        <section>
          <SectionHeading icon={ImageIcon}>Photographs</SectionHeading>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {photos.map((url) => {
              const src = getMediaUrl(url)
              return (
              <a
                key={url}
                href={src}
                target="_blank"
                rel="noreferrer"
                className="group relative block overflow-hidden rounded-2xl border border-hair bg-ink-card"
              >
                <img
                  src={src}
                  alt=""
                  crossOrigin="use-credentials"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover opacity-90 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1.5 text-[10px] uppercase tracking-label text-cream opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                  Open <ExternalLink size={10} />
                </span>
              </a>
              )
            })}
          </div>
        </section>
      )}

      {hasVideos && (
        <section>
          <SectionHeading icon={Video}>Videos</SectionHeading>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {videos.map((url) => (
              <video
                key={url}
                src={getMediaUrl(url)}
                crossOrigin="use-credentials"
                controls
                preload="metadata"
                className="aspect-video w-full rounded-2xl border border-hair bg-ink-card"
              />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

function UnlockedState({ capsule }) {
  return (
    <div>
      {/* Letter surface — warm paper-inspired panel */}
      <div className="relative overflow-hidden rounded-3xl border border-hair">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #221d16 0%, #1c1813 100%)',
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(237,229,215,0.6) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
        <div className="relative px-8 py-12 sm:px-16 sm:py-16">
          <p className="text-[11px] font-medium uppercase tracking-label text-gold">
            A message from the past
          </p>
          <div className="mt-8 whitespace-pre-wrap font-serif text-xl leading-[1.75] text-cream sm:text-2xl sm:leading-[1.7]">
            {capsule.message}
          </div>
        </div>
      </div>

      <MediaGallery photos={capsule.photos} videos={capsule.videos} />
    </div>
  )
}