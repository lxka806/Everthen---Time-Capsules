import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Plus, Archive, Sparkles } from "lucide-react"
import CapsuleCard from "../components/CapsuleCard"
import API from "../services/api"
import { useAuth } from "../context/useAuth"

function Dashboard() {
    const { user } = useAuth()
    const [capsules, setCapsules] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        let isCurrent = true
        API.get("/messages")
            .then(({ data }) => {
                if (isCurrent) setCapsules(data.letters)
            })
            .catch((requestError) => {
                if (isCurrent) setError(requestError.response?.data?.message || "Could not load your capsules.")
            })
            .finally(() => {
                if (isCurrent) setLoading(false)
            })
        return () => {
            isCurrent = false
        }
    }, [])

    const openedCount = capsules.filter((capsule) => capsule.message !== null).length
    const sealedCount = capsules.length - openedCount

    return (
        <main className="min-h-screen bg-ink text-cream">
            <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-wrap items-end justify-between gap-6 border-b border-hair pb-10"
                >
                    <div>
                        <p className="text-[11px] font-medium uppercase tracking-label text-gold">
                            Your collection
                        </p>
                        <h1 className="mt-4 font-serif text-4xl leading-[1.05] text-cream sm:text-5xl">
                            Hello, {user?.fullname}
                        </h1>
                        <p className="mt-3 max-w-md text-[14px] leading-7 text-cream-soft">
                            Every moment you save becomes a memory worth returning to.
                        </p>
                    </div>
                    <Link
                        to="/capsules/new"
                        className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-gold-light"
                    >
                        <Plus size={14} aria-hidden />
                        Create a capsule
                    </Link>
                </motion.div>

                {/* Stats */}
                <section className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-hair bg-hair sm:grid-cols-2">
                    <div className="bg-ink-card p-6 sm:p-8">
                        <p className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-label text-cream-muted">
                            <Archive size={12} className="text-gold/70" aria-hidden />
                            Total capsules
                        </p>
                        <p className="mt-4 font-serif text-5xl leading-none text-cream tabular-nums">
                            {loading ? "—" : capsules.length}
                        </p>
                    </div>
                    <div className="bg-ink-card p-6 sm:p-8">
                        <p className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-label text-cream-muted">
                            <Sparkles size={12} className="text-gold/70" aria-hidden />
                            Ready to open
                        </p>
                        <p className="mt-4 font-serif text-5xl leading-none text-gold-light tabular-nums">
                            {loading ? "—" : openedCount}
                        </p>
                    </div>
                </section>

                {/* List */}
                <section className="mt-14">
                    <div className="flex items-end justify-between gap-4">
                        <h2 className="font-serif text-2xl text-cream sm:text-3xl">
                            Your capsules
                        </h2>
                        {!loading && capsules.length > 0 && (
                            <p className="text-[11px] uppercase tracking-label text-cream-muted">
                                {sealedCount} sealed · {openedCount} opened
                            </p>
                        )}
                    </div>

                    {loading && (
                        <div className="mt-6 grid gap-4 md:grid-cols-2" role="status" aria-live="polite">
                            {[0, 1, 2, 3].map((i) => (
                                <div
                                    key={i}
                                    className="h-52 animate-pulse rounded-2xl border border-hair bg-ink-card"
                                />
                            ))}
                        </div>
                    )}

                    {error && (
                        <div
                            className="mt-6 rounded-2xl border border-warning/40 bg-warning/10 p-6 text-sm text-cream"
                            role="alert"
                        >
                            <p className="font-medium text-warning">Something went wrong</p>
                            <p className="mt-1 text-cream-soft">{error}</p>
                        </div>
                    )}

                    {!loading && !error && capsules.length === 0 && (
                        <div className="mt-6 rounded-2xl border border-dashed border-hair bg-ink-soft p-12 text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/30 bg-ink-card">
                                <Archive size={22} className="text-gold" aria-hidden />
                            </div>
                            <h3 className="mt-6 font-serif text-2xl text-cream">
                                Your first capsule starts here
                            </h3>
                            <p className="mx-auto mt-3 max-w-sm text-[14px] leading-7 text-cream-soft">
                                Save a message for a future date. It will be waiting when the time comes.
                            </p>
                            <Link
                                to="/capsules/new"
                                className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-gold-light"
                            >
                                <Plus size={14} aria-hidden />
                                Create your first capsule
                            </Link>
                        </div>
                    )}

                    {!loading && capsules.length > 0 && (
                        <div className="mt-6 grid gap-4 md:grid-cols-2">
                            {capsules.map((capsule) => (
                                <CapsuleCard capsule={capsule} key={capsule._id} />
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </main>
    )
}

export default Dashboard