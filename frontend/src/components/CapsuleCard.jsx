import { Link } from "react-router-dom"
import { Lock, Unlock, Calendar } from "lucide-react"

function formatDate(value) {
    if (!value) return "—"
    const d = new Date(value)
    if (Number.isNaN(d.getTime())) return "—"
    return d.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })
}

export default function CapsuleCard({ capsule }) {
    const isLocked = capsule.message === null
    const isPast = capsule.openTime && new Date(capsule.openTime) <= new Date()
    const ready = isLocked && isPast

    return (
        <Link
            to={`/capsules/${capsule._id}`}
            className="group block overflow-hidden rounded-2xl border border-hair bg-ink-card p-6 transition-colors hover:border-gold/30 hover:bg-ink-raised"
        >
            <div className="flex items-start justify-between gap-4">
                <h3 className="font-serif text-xl leading-snug text-cream transition-colors group-hover:text-gold-light">
                    {capsule.title}
                </h3>
                <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium uppercase tracking-label ${
                        ready
                            ? "border-gold/60 bg-gold-subtle text-gold-light"
                            : isLocked
                            ? "border-gold/30 text-gold"
                            : "border-success/50 text-[#9DBBA8]"
                    }`}
                >
                    {isLocked ? <Lock size={10} aria-hidden /> : <Unlock size={10} aria-hidden />}
                    {ready ? "Ready" : isLocked ? "Sealed" : "Opened"}
                </span>
            </div>

            <p className="mt-4 inline-flex items-center gap-2 text-[12px] text-cream-muted">
                <Calendar size={12} className="text-gold/70" aria-hidden />
                {isLocked ? "Opens" : "Opened"} {formatDate(capsule.openTime)}
            </p>

            <p className="mt-1 text-[11px] text-cream-muted">
                Created {formatDate(capsule.startTime)}
            </p>
        </Link>
    )
}