import { useCallback, useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import {
    ArrowLeft,
    Search,
    Star,
    Trash2,
    X,
    Check,
    MessageSquare,
    Loader2,
} from "lucide-react"
import {
    getAdminFeedback,
    getAdminFeedbackStats,
    updateFeedbackStatus,
    respondToFeedback,
    featureFeedback,
    deleteAdminFeedback,
    FEEDBACK_TYPES,
    FEEDBACK_STATUS,
} from "../../services/feedback"
import FeedbackStatusBadge from "../../components/feedback/FeedbackStatusBadge"
import StarRating from "../../components/feedback/StarRating"

const fieldBase =
    "w-full rounded-xl border border-hair bg-ink-soft px-4 py-2.5 text-[13px] text-cream placeholder:text-cream-muted outline-none focus:border-gold/50"

export default function AdminFeedback() {
    const [stats, setStats] = useState(null)
    const [statsError, setStatsError] = useState("")

    const [list, setList] = useState([])
    const [total, setTotal] = useState(0)
    const [pages, setPages] = useState(1)
    const [loading, setLoading] = useState(true)
    const [listError, setListError] = useState("")

    const [filterType, setFilterType] = useState("")
    const [filterStatus, setFilterStatus] = useState("")
    const [search, setSearch] = useState("")
    const [page, setPage] = useState(1)
    const limit = 10

    const [selected, setSelected] = useState(null)
    const [busy, setBusy] = useState(false)

    const loadStats = useCallback(async () => {
        try {
            const data = await getAdminFeedbackStats()
            setStats(data.stats)
        } catch (err) {
            setStatsError(err.response?.data?.message || "Could not load stats.")
        }
    }, [])

    const loadList = useCallback(async () => {
        setLoading(true)
        setListError("")
        try {
            const data = await getAdminFeedback({
                type: filterType || undefined,
                status: filterStatus || undefined,
                search: search.trim() || undefined,
                page,
                limit,
            })
            setList(data.feedback || [])
            setTotal(data.total || 0)
            setPages(data.pages || 1)
        } catch (err) {
            setListError(err.response?.data?.message || "Could not load feedback.")
        } finally {
            setLoading(false)
        }
    }, [filterType, filterStatus, search, page])

    useEffect(() => {
        loadStats()
    }, [loadStats])

    useEffect(() => {
        loadList()
    }, [loadList])

    useEffect(() => {
        setPage(1)
    }, [filterType, filterStatus, search])

    async function withBusy(fn) {
        setBusy(true)
        try {
            await fn()
        } finally {
            setBusy(false)
        }
    }

    async function changeStatus(feedback, status) {
        await withBusy(async () => {
            try {
                const data = await updateFeedbackStatus(feedback._id, status)
                setSelected(data.feedback)
                loadList()
                loadStats()
            } catch (err) {
                alert(err.response?.data?.message || "Could not update status.")
            }
        })
    }

    async function respond(feedback, text) {
        if (!text.trim()) return
        await withBusy(async () => {
            try {
                const data = await respondToFeedback(feedback._id, text.trim())
                setSelected(data.feedback)
                loadList()
            } catch (err) {
                alert(err.response?.data?.message || "Could not send response.")
            }
        })
    }

    async function toggleFeature(feedback) {
        await withBusy(async () => {
            try {
                const data = await featureFeedback(feedback._id)
                setSelected(data.feedback)
                loadList()
            } catch (err) {
                alert(err.response?.data?.message || "Could not toggle feature.")
            }
        })
    }

    async function remove(feedback) {
        if (!window.confirm("Delete this feedback permanently?")) return
        await withBusy(async () => {
            try {
                await deleteAdminFeedback(feedback._id)
                setSelected(null)
                loadList()
                loadStats()
            } catch (err) {
                alert(err.response?.data?.message || "Could not delete feedback.")
            }
        })
    }

    const statCards = useMemo(() => {
        if (!stats) return []
        return [
            { label: "Total", value: stats.total },
            { label: "Pending", value: stats.pending },
            { label: "Under review", value: stats.underReview },
            { label: "Resolved", value: stats.resolved },
        ]
    }, [stats])

    return (
        <main className="min-h-screen bg-ink text-cream">
            <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
                <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 text-[11px] uppercase tracking-label text-cream-muted hover:text-cream-soft"
                >
                    <ArrowLeft size={14} /> Back to dashboard
                </Link>

                <header className="mt-8">
                    <p className="text-[11px] uppercase tracking-label text-gold">
                        Admin only
                    </p>
                    <h1 className="mt-4 font-serif text-4xl text-cream sm:text-5xl">
                        Feedback overview
                    </h1>
                </header>

                {statsError && (
                    <div className="mt-4 rounded-xl border border-warning/40 bg-warning/10 p-4 text-sm text-cream-soft">
                        {statsError}
                    </div>
                )}

                <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {statCards.map((s) => (
                        <div
                            key={s.label}
                            className="rounded-2xl border border-hair bg-ink-card p-5"
                        >
                            <p className="text-[10px] uppercase tracking-label text-cream-muted">
                                {s.label}
                            </p>
                            <p className="mt-3 font-serif text-3xl tabular-nums text-cream">
                                {s.value}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                    <div className="relative flex-1">
                        <Search
                            size={14}
                            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-cream-muted"
                        />
                        <input
                            className={`${fieldBase} pl-9`}
                            placeholder="Search subject or message…"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <select
                        className={fieldBase + " sm:w-40"}
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                    >
                        <option value="">All types</option>
                        {FEEDBACK_TYPES.map((t) => (
                            <option key={t.id} value={t.id}>
                                {t.label}
                            </option>
                        ))}
                    </select>
                    <select
                        className={fieldBase + " sm:w-44"}
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        <option value="">All statuses</option>
                        {Object.entries(FEEDBACK_STATUS).map(([k, v]) => (
                            <option key={k} value={k}>
                                {v.label}
                            </option>
                        ))}
                    </select>
                </div>

                {listError && (
                    <div className="mt-4 rounded-xl border border-warning/40 bg-warning/10 p-4 text-sm text-cream-soft">
                        {listError}
                    </div>
                )}

                {loading ? (
                    <div className="mt-6 space-y-3">
                        {[0, 1, 2, 3].map((i) => (
                            <div
                                key={i}
                                className="h-24 animate-pulse rounded-2xl border border-hair bg-ink-card"
                            />
                        ))}
                    </div>
                ) : list.length === 0 ? (
                    <div className="mt-6 rounded-2xl border border-dashed border-hair bg-ink-soft p-12 text-center">
                        <MessageSquare size={28} className="mx-auto text-gold/60" />
                        <p className="mt-4 font-serif text-2xl text-cream">
                            No feedback matches your filters.
                        </p>
                    </div>
                ) : (
                    <ul className="mt-6 space-y-2">
                        {list.map((f) => (
                            <li key={f._id}>
                                <button
                                    onClick={() => setSelected(f)}
                                    className="w-full rounded-2xl border border-hair bg-ink-card p-5 text-left transition-colors hover:border-gold/30 hover:bg-ink-raised"
                                >
                                    <div className="flex flex-wrap items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <p className="text-[10px] uppercase tracking-label text-cream-muted">
                                                {FEEDBACK_TYPES.find(
                                                    (t) => t.id === f.type
                                                )?.label || f.type}
                                                {f.isFeatured && (
                                                    <span className="ml-2 text-gold">
                                                        · Featured
                                                    </span>
                                                )}
                                            </p>
                                            <h3 className="mt-1 font-serif text-lg text-cream">
                                                {f.subject}
                                            </h3>
                                            <p className="mt-1 truncate text-[12px] text-cream-muted">
                                                {f.user?.username ||
                                                    f.user?.email ||
                                                    "Unknown user"}{" "}
                                                ·{" "}
                                                {new Date(
                                                    f.createdAt
                                                ).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <FeedbackStatusBadge status={f.status} />
                                    </div>
                                </button>
                            </li>
                        ))}
                    </ul>
                )}

                {pages > 1 && (
                    <div className="mt-6 flex items-center justify-between">
                        <p className="text-[11px] text-cream-muted">
                            Page {page} of {pages} · {total} total
                        </p>
                        <div className="flex gap-2">
                            <button
                                disabled={page <= 1}
                                onClick={() => setPage((p) => p - 1)}
                                className="rounded-full border border-hair px-4 py-2 text-[11px] uppercase tracking-label text-cream-muted disabled:opacity-40"
                            >
                                Prev
                            </button>
                            <button
                                disabled={page >= pages}
                                onClick={() => setPage((p) => p + 1)}
                                className="rounded-full border border-hair px-4 py-2 text-[11px] uppercase tracking-label text-cream-muted disabled:opacity-40"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <AnimatePresence>
                {selected && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex justify-end bg-ink/80 backdrop-blur-sm"
                        onClick={() => setSelected(null)}
                    >
                        <motion.aside
                            initial={{ x: 40, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: 40, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            onClick={(e) => e.stopPropagation()}
                            className="h-full w-full max-w-lg overflow-y-auto border-l border-hair bg-ink-card p-6 sm:p-8"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <p className="text-[10px] uppercase tracking-label text-cream-muted">
                                        {FEEDBACK_TYPES.find(
                                            (t) => t.id === selected.type
                                        )?.label || selected.type}
                                    </p>
                                    <h2 className="mt-2 font-serif text-2xl text-cream">
                                        {selected.subject}
                                    </h2>
                                </div>
                                <button
                                    onClick={() => setSelected(null)}
                                    className="rounded-full p-2 text-cream-muted hover:bg-ink-soft hover:text-cream"
                                    aria-label="Close"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            <div className="mt-4 flex items-center justify-between">
                                <FeedbackStatusBadge status={selected.status} />
                                <button
                                    onClick={() => toggleFeature(selected)}
                                    disabled={busy}
                                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] uppercase tracking-label ${
                                        selected.isFeatured
                                            ? "border-gold/60 text-gold bg-gold-subtle"
                                            : "border-hair text-cream-muted hover:text-cream"
                                    }`}
                                >
                                    <Star
                                        size={11}
                                        className={
                                            selected.isFeatured ? "fill-gold" : ""
                                        }
                                    />
                                    {selected.isFeatured ? "Featured" : "Feature"}
                                </button>
                            </div>

                            <p className="mt-5 whitespace-pre-wrap text-[13px] leading-7 text-cream-soft">
                                {selected.message}
                            </p>

                            {selected.rating ? (
                                <div className="mt-4">
                                    <StarRating value={selected.rating} readOnly />
                                </div>
                            ) : null}

                            <dl className="mt-6 grid grid-cols-2 gap-3 rounded-xl border border-hair bg-ink-soft p-4 text-[12px]">
                                <div>
                                    <dt className="text-cream-muted">From</dt>
                                    <dd className="mt-1 text-cream">
                                        {selected.user?.username ||
                                            selected.user?.email ||
                                            "—"}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-cream-muted">Submitted</dt>
                                    <dd className="mt-1 text-cream">
                                        {new Date(selected.createdAt).toLocaleString()}
                                    </dd>
                                </div>
                            </dl>

                            <div className="mt-6">
                                <p className="text-[10px] uppercase tracking-label text-cream-muted">
                                    Change status
                                </p>
                                <div className="mt-2 flex flex-wrap gap-2">
                                    {Object.entries(FEEDBACK_STATUS).map(([k, v]) => (
                                        <button
                                            key={k}
                                            disabled={busy || selected.status === k}
                                            onClick={() => changeStatus(selected, k)}
                                            className={`rounded-full border px-3 py-1.5 text-[10px] uppercase tracking-label ${
                                                selected.status === k
                                                    ? "border-gold/60 bg-gold-subtle text-gold-light"
                                                    : "border-hair text-cream-muted hover:text-cream"
                                            }`}
                                        >
                                            {v.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <ResponseBox
                                onRespond={(text) => respond(selected, text)}
                                existing={selected.adminResponse}
                                busy={busy}
                            />

                            <button
                                onClick={() => remove(selected)}
                                disabled={busy}
                                className="mt-8 inline-flex items-center gap-2 rounded-full border border-warning/40 px-4 py-2 text-[10px] uppercase tracking-label text-warning hover:bg-warning/10 disabled:opacity-60"
                            >
                                <Trash2 size={11} /> Delete feedback
                            </button>
                        </motion.aside>
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    )
}

function ResponseBox({ existing, onRespond, busy }) {
    const [text, setText] = useState(existing || "")
    useEffect(() => {
        setText(existing || "")
    }, [existing])
    return (
        <div className="mt-6">
            <p className="text-[10px] uppercase tracking-label text-cream-muted">
                {existing ? "Update response" : "Respond to user"}
            </p>
            <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                className={`mt-2 min-h-24 ${fieldBase} resize-y`}
                placeholder="Write a response…"
            />
            <button
                onClick={() => onRespond(text)}
                disabled={busy || !text.trim()}
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink hover:bg-gold-light disabled:opacity-60"
            >
                {busy ? (
                    <Loader2 size={12} className="animate-spin" />
                ) : (
                    <Check size={12} />
                )}
                {existing ? "Update response" : "Send response"}
            </button>
        </div>
    )
}