import { useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import {
    ArrowLeft,
    ArrowRight,
    Mail,
    User as UserIcon,
    CalendarDays,
    LockKeyhole,
    Unlock,
    Image as ImageIcon,
    BookOpen,
    Hourglass,
    Quote,
} from "lucide-react"
import { useAuth } from "../context/useAuth"
import API from "../services/api"

function ProfileStat({ icon: Icon, label, description, value, loading }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-hair bg-ink-card p-5 transition-colors hover:border-gold/30"
        >
            <Icon size={18} className="text-gold" aria-hidden />
            <p className="mt-5 font-serif text-3xl tabular-nums text-cream">
                {loading ? (
                    <span className="inline-block h-7 w-10 animate-pulse rounded bg-ink-soft" />
                ) : (
                    value
                )}
            </p>
            <p className="mt-2 text-[11px] font-medium text-cream">{label}</p>
            <p className="mt-1 text-[10px] text-cream-muted">{description}</p>
        </motion.div>
    )
}

export default function Profile() {
    const { user } = useAuth()
    const initial = user?.fullname?.[0]?.toUpperCase() || "?"

    const [capsules, setCapsules] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        let isCurrent = true
        API.get("/messages")
            .then(({ data }) => {
                if (isCurrent) setCapsules(data.letters || [])
            })
            .catch((err) => {
                if (isCurrent)
                    setError(
                        err.response?.data?.message ||
                            "Could not load your capsule statistics."
                    )
            })
            .finally(() => {
                if (isCurrent) setLoading(false)
            })
        return () => {
            isCurrent = false
        }
    }, [])

    const stats = useMemo(() => {
        const total = capsules.length
        const sealed = capsules.filter((c) => c.message === null).length
        const opened = capsules.filter((c) => c.message !== null).length
        const photos = capsules.reduce(
            (sum, c) => sum + (c.photos?.length || 0),
            0
        )
        return { total, sealed, opened, photos }
    }, [capsules])

    return (
        <main className="min-h-screen bg-ink text-cream">
            <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">

                <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-label text-cream-muted transition-colors hover:text-cream-soft"
                >
                    <ArrowLeft size={14} aria-hidden />
                    Back to dashboard
                </Link>

                <div className="mt-10 grid gap-12 lg:grid-cols-[360px_1fr] lg:gap-16">

                    {/* ================= LEFT — Editorial brand panel ================= */}
                    <motion.aside
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className="relative"
                    >
                        <div
                            aria-hidden
                            className="pointer-events-none absolute -left-10 top-10 h-64 w-64 rounded-full opacity-40 blur-3xl"
                            style={{
                                background:
                                    "radial-gradient(circle, rgba(184,154,106,0.35), transparent 70%)",
                            }}
                        />

                        <div className="relative">
                            <p className="text-[11px] font-medium uppercase tracking-label text-gold">
                                Your personal archive
                            </p>

                            <h1 className="mt-5 font-serif text-4xl leading-[1.02] text-cream sm:text-5xl">
                                Some things are{" "}
                                <span className="italic text-gold-light">
                                    worth waiting for.
                                </span>
                            </h1>

                            <p className="mt-6 max-w-sm text-[14px] leading-7 text-cream-soft">
                                This is where your identity meets your memories —
                                the person you are today, and everything you've
                                chosen to preserve.
                            </p>

                            <div className="mt-10 flex items-center gap-4">
                                <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 bg-ink-card">
                                    <div
                                        aria-hidden
                                        className="absolute inset-0 rounded-full"
                                        style={{
                                            background:
                                                "radial-gradient(circle, rgba(184,154,106,0.28), transparent 65%)",
                                        }}
                                    />
                                    <Hourglass
                                        size={22}
                                        className="relative text-gold"
                                        aria-hidden
                                    />
                                </div>
                                <div>
                                    <p className="text-[10px] font-medium uppercase tracking-label text-gold">
                                        Save today
                                    </p>
                                    <p className="mt-1 font-serif text-lg text-cream">
                                        Meet tomorrow.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-12 border-t border-hair pt-8">
                                <Quote
                                    size={18}
                                    className="text-gold/60"
                                    aria-hidden
                                />
                                <p className="mt-4 font-serif text-xl leading-[1.55] text-cream-soft">
                                    "A message from who you were, waiting for
                                    who you'll become."
                                </p>
                            </div>

                            {user?.createdAt && (
                                <div className="mt-12 rounded-2xl border border-hair bg-ink-card p-5">
                                    <p className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-label text-cream-muted">
                                        <CalendarDays
                                            size={12}
                                            className="text-gold"
                                            aria-hidden
                                        />
                                        Member since
                                    </p>
                                    <p className="mt-2 font-serif text-xl text-cream">
                                        {new Date(user.createdAt).toLocaleDateString(
                                            undefined,
                                            { month: "long", year: "numeric" }
                                        )}
                                    </p>
                                </div>
                            )}
                        </div>
                    </motion.aside>

                    {/* ================= RIGHT — Account + stats ================= */}
                    <div className="min-w-0">

                        {/* Identity card */}
                        <motion.section
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.7,
                                delay: 0.1,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="relative overflow-hidden rounded-3xl border border-hair bg-ink-card"
                        >
                            <div
                                aria-hidden
                                className="pointer-events-none absolute inset-0"
                                style={{
                                    background:
                                        "radial-gradient(ellipse at 100% 0%, rgba(184,154,106,0.14), transparent 55%)",
                                }}
                            />

                            <div className="relative p-8 sm:p-10">
                                <div className="flex items-center gap-5">
                                    <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-ink-soft">
                                        <div
                                            aria-hidden
                                            className="absolute inset-0 rounded-full"
                                            style={{
                                                background:
                                                    "radial-gradient(circle, rgba(184,154,106,0.35), transparent 65%)",
                                            }}
                                        />
                                        <span className="relative font-serif text-3xl text-gold-light">
                                            {initial}
                                        </span>
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-[10px] font-medium uppercase tracking-label text-cream-muted">
                                            Signed in as
                                        </p>
                                        <h2 className="mt-2 truncate font-serif text-2xl text-cream sm:text-3xl">
                                            {user?.fullname || "Your name"}
                                        </h2>
                                        <p className="mt-2 flex items-center gap-2 text-sm text-cream-soft">
                                            <Mail
                                                size={13}
                                                className="text-gold"
                                                aria-hidden
                                            />
                                            {user?.email || "No email available"}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-8 grid gap-6 border-t border-hair pt-6 sm:grid-cols-2">
                                    <div>
                                        <p className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-label text-cream-muted">
                                            <UserIcon
                                                size={12}
                                                className="text-gold"
                                                aria-hidden
                                            />
                                            Full name
                                        </p>
                                        <p className="mt-2 text-sm text-cream">
                                            {user?.fullname || "—"}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-label text-cream-muted">
                                            <Mail
                                                size={12}
                                                className="text-gold"
                                                aria-hidden
                                            />
                                            Email address
                                        </p>
                                        <p className="mt-2 break-all text-sm text-cream">
                                            {user?.email || "—"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.section>

                        {/* Stats */}
                        <section className="mt-12">
                            <div className="mb-6 flex items-end justify-between gap-4">
                                <div>
                                    <p className="text-[10px] font-medium uppercase tracking-label text-gold">
                                        Your memories
                                    </p>
                                    <h2 className="mt-3 font-serif text-2xl text-cream sm:text-3xl">
                                        Your archive at a glance
                                    </h2>
                                </div>
                                <p className="hidden text-[11px] uppercase tracking-label text-cream-muted sm:block">
                                    Live totals
                                </p>
                            </div>

                            {error && (
                                <div
                                    role="alert"
                                    className="mb-4 rounded-2xl border border-warning/40 bg-warning/10 p-4 text-sm text-cream-soft"
                                >
                                    {error}
                                </div>
                            )}

                            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                                <ProfileStat
                                    icon={BookOpen}
                                    label="Total capsules"
                                    description="Your created memories"
                                    value={stats.total}
                                    loading={loading}
                                />
                                <ProfileStat
                                    icon={LockKeyhole}
                                    label="Sealed"
                                    description="Waiting to open"
                                    value={stats.sealed}
                                    loading={loading}
                                />
                                <ProfileStat
                                    icon={Unlock}
                                    label="Opened"
                                    description="Memories revisited"
                                    value={stats.opened}
                                    loading={loading}
                                />
                                <ProfileStat
                                    icon={ImageIcon}
                                    label="Photos saved"
                                    description="Moments preserved"
                                    value={stats.photos}
                                    loading={loading}
                                />
                            </div>
                        </section>

                        {/* Footer CTA */}
                        <div className="mt-12 flex flex-col gap-4 border-t border-hair pt-8 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-xs text-cream-muted">
                                Your memories belong to you. Preserve them
                                carefully.
                            </p>
                            <Link
                                to="/dashboard"
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-gold-light"
                            >
                                Go to dashboard
                                <ArrowRight size={14} aria-hidden />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}