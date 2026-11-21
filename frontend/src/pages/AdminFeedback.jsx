import { useCallback, useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Bug, CheckCircle2, FileText, MessageSquare, Star } from "lucide-react"
import API from "../services/api"
import AdminFeedbackTable from "../components/feedback/AdminFeedbackTable"
import ReviewStatistics from "../components/feedback/ReviewStatistics"

const TABS = [
    { id: "", label: "All submissions" },
    { id: "review", label: "Reviews" },
    { id: "suggestion", label: "Suggestions" },
    { id: "bug", label: "Bug reports" },
    { id: "other", label: "Other feedback" }
]

function Stat({ icon: Icon, label, value }) {
    return (
        <div className="rounded-2xl border border-hair bg-ink-card p-5">
            <Icon size={16} className="text-gold" aria-hidden />
            <p className="mt-4 font-serif text-3xl text-cream">{value ?? "—"}</p>
            <p className="mt-1 text-xs text-cream-muted">{label}</p>
        </div>
    )
}

export default function AdminFeedback() {
    const [type, setType] = useState("")
    const [status, setStatus] = useState("")
    const [sort, setSort] = useState("newest")
    const [search, setSearch] = useState("")
    const [page, setPage] = useState(1)
    const [items, setItems] = useState([])
    const [pagination, setPagination] = useState(null)
    const [stats, setStats] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [notice, setNotice] = useState("")
    const [refresh, setRefresh] = useState(0)

    const loadList = useCallback(async (signal) => {
        setLoading(true)
        setError("")
        try {
            const { data } = await API.get("/admin/feedback", {
                params: { type, status, sort, q: search, page, limit: 10 },
                signal
            })
            setItems(data.items || [])
            setPagination(data.pagination || null)
        } catch (requestError) {
            if (requestError.code !== "ERR_CANCELED") {
                setError(requestError.response?.data?.message || "Could not load submissions.")
            }
        } finally {
            setLoading(false)
        }
    }, [type, status, sort, search, page])

    useEffect(() => {
        const controller = new AbortController()
        loadList(controller.signal)
        return () => controller.abort()
    }, [loadList, refresh])

    useEffect(() => {
        let current = true
        API.get("/admin/feedback/stats")
            .then(({ data }) => { if (current) setStats(data) })
            .catch((requestError) => { if (current) setError(requestError.response?.data?.message || "Could not load dashboard statistics.") })
        return () => { current = false }
    }, [refresh])

    function reload(message) {
        setNotice(message)
        setRefresh((value) => value + 1)
    }

    async function updateStatus(item, nextStatus) {
        try {
            await API.patch(`/admin/feedback/${item._id}/status`, { status: nextStatus })
            reload("Submission status updated.")
        } catch (requestError) {
            setError(requestError.response?.data?.message || "Could not update status.")
        }
    }

    async function respond(item, response) {
        try {
            await API.patch(`/admin/feedback/${item._id}/respond`, { response })
            reload("Your response was saved.")
        } catch (requestError) {
            setError(requestError.response?.data?.message || "Could not save your response.")
        }
    }

    async function feature(item, isFeatured) {
        try {
            await API.patch(`/admin/feedback/${item._id}/feature`, { isFeatured })
            reload(isFeatured ? "Review featured on the homepage." : "Review removed from featured reviews.")
        } catch (requestError) {
            setError(requestError.response?.data?.message || "Could not update featured review.")
        }
    }

    async function remove(item) {
        if (!window.confirm(`Permanently delete “${item.subject}”?`)) return
        try {
            await API.delete(`/admin/feedback/${item._id}`)
            reload("Submission deleted.")
        } catch (requestError) {
            setError(requestError.response?.data?.message || "Could not delete submission.")
        }
    }

    return (
        <main className="min-h-screen bg-ink text-cream">
            <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
                <motion.header initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                    <p className="text-[10px] font-medium uppercase tracking-label text-gold">Everthen · Administration</p>
                    <h1 className="mt-3 font-serif text-4xl text-cream sm:text-5xl">Feedback desk</h1>
                    <p className="mt-3 text-sm text-cream-muted">Review submissions, respond to members, and select public reviews.</p>
                </motion.header>

                {notice && <p className="mt-5 rounded-xl border border-success/30 bg-success/10 p-3 text-sm text-cream" role="status">{notice}</p>}
                {error && <p className="mt-5 rounded-xl border border-warning/30 bg-warning/10 p-3 text-sm text-cream" role="alert">{error}</p>}

                <section className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5" aria-label="Feedback overview">
                    <Stat icon={FileText} label="Total submissions" value={stats?.total} />
                    <Stat icon={Star} label="Website reviews" value={stats?.reviews} />
                    <Stat icon={MessageSquare} label="Pending" value={stats?.pending} />
                    <Stat icon={Bug} label="Bug reports" value={stats?.bugs} />
                    <Stat icon={CheckCircle2} label="Resolved" value={stats?.resolved} />
                </section>
                <div className="mt-4 max-w-sm">
                    <ReviewStatistics stats={{ average: stats?.averageRating || 0, total: stats?.reviews || 0, distribution: {} }} compact />
                </div>

                <div className="mt-10 flex gap-2 overflow-x-auto border-b border-hair pb-3" role="tablist" aria-label="Submission categories">
                    {TABS.map((tab) => (
                        <button key={tab.id || "all"} type="button" role="tab" aria-selected={type === tab.id} onClick={() => { setType(tab.id); setPage(1) }} className={`shrink-0 rounded-full px-4 py-2 text-xs ${type === tab.id ? "bg-gold text-ink" : "border border-hair text-cream-muted hover:text-cream"}`}>
                            {tab.label}
                        </button>
                    ))}
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    <label className="text-xs text-cream-muted">
                        Search
                        <input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1) }} maxLength={100} className="mt-2 w-full rounded-lg border border-hair bg-ink-soft px-3 py-2 text-sm text-cream" placeholder="Subject or message" />
                    </label>
                    <label className="text-xs text-cream-muted">
                        Status
                        <select value={status} onChange={(event) => { setStatus(event.target.value); setPage(1) }} className="mt-2 w-full rounded-lg border border-hair bg-ink-soft px-3 py-2 text-sm text-cream">
                            <option value="">All statuses</option>
                            <option value="pending">Pending</option>
                            <option value="under_review">Under review</option>
                            <option value="resolved">Resolved</option>
                            <option value="rejected">Rejected</option>
                        </select>
                    </label>
                    <label className="text-xs text-cream-muted">
                        Sort by
                        <select value={sort} onChange={(event) => setSort(event.target.value)} className="mt-2 w-full rounded-lg border border-hair bg-ink-soft px-3 py-2 text-sm text-cream">
                            <option value="newest">Newest first</option>
                            <option value="oldest">Oldest first</option>
                        </select>
                    </label>
                </div>
                <AdminFeedbackTable items={items} loading={loading} error="" onStatusChange={updateStatus} onRespond={respond} onFeature={feature} onDelete={remove} />
                {pagination?.pages > 1 && (
                    <nav className="mt-6 flex items-center justify-between" aria-label="Admin submission pages">
                        <button type="button" disabled={page <= 1} onClick={() => setPage((value) => value - 1)} className="rounded-full border border-hair px-4 py-2 text-xs text-cream-soft disabled:opacity-40">Previous</button>
                        <span className="text-xs text-cream-muted">Page {page} of {pagination.pages} · {pagination.total} submissions</span>
                        <button type="button" disabled={page >= pagination.pages} onClick={() => setPage((value) => value + 1)} className="rounded-full border border-hair px-4 py-2 text-xs text-cream-soft disabled:opacity-40">Next</button>
                    </nav>
                )}
            </div>
        </main>
    )
}
