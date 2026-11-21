import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowLeft, Heart, Sparkles } from "lucide-react"
import API from "../services/api"
import FeedbackForm from "../components/feedback/FeedbackForm"
import FeedbackHistory from "../components/feedback/FeedbackHistory"

export default function YourVoice() {
    const [items, setItems] = useState([])
    const [pagination, setPagination] = useState(null)
    const [page, setPage] = useState(1)
    const [loadingHistory, setLoadingHistory] = useState(true)
    const [historyError, setHistoryError] = useState("")
    const [formError, setFormError] = useState("")
    const [success, setSuccess] = useState("")
    const [submitting, setSubmitting] = useState(false)
    const [editing, setEditing] = useState(null)
    const [refresh, setRefresh] = useState(0)
    const submissionLock = useRef(false)

    useEffect(() => {
        let current = true
        setLoadingHistory(true)
        setHistoryError("")
        API.get("/feedback/my", { params: { page, limit: 6 } })
            .then(({ data }) => {
                if (!current) return
                setItems(data.items || [])
                setPagination(data.pagination || null)
            })
            .catch((error) => {
                if (current) setHistoryError(error.response?.data?.message || "Could not load your contributions.")
            })
            .finally(() => {
                if (current) setLoadingHistory(false)
            })
        return () => { current = false }
    }, [page, refresh])

    async function handleSubmit(values) {
        if (submissionLock.current) return
        submissionLock.current = true
        setSubmitting(true)
        setFormError("")
        setSuccess("")
        try {
            if (editing) {
                await API.patch(`/feedback/${editing._id}`, {
                    subject: values.subject,
                    message: values.message,
                    rating: values.rating
                })
                setEditing(null)
                setSuccess("Your contribution has been updated.")
            } else {
                let payload = {
                    type: values.type,
                    subject: values.subject,
                    message: values.message
                }
                if (values.rating) payload.rating = values.rating
                if (values.screenshot) {
                    const formData = new FormData()
                    Object.entries(payload).forEach(([key, value]) => formData.append(key, value))
                    formData.append("screenshot", values.screenshot)
                    payload = formData
                }
                await API.post("/feedback", payload)
                setSuccess("Thank you. Your feedback has been received.")
                setPage(1)
            }
            setRefresh((value) => value + 1)
        } catch (error) {
            setFormError(error.response?.data?.message || "Could not submit your feedback. Please try again.")
        } finally {
            submissionLock.current = false
            setSubmitting(false)
        }
    }

    async function handleDelete(feedback) {
        if (!window.confirm("Delete this pending contribution?")) return
        setHistoryError("")
        try {
            await API.delete(`/feedback/${feedback._id}`)
            setSuccess("Your contribution has been deleted.")
            setRefresh((value) => value + 1)
        } catch (error) {
            setHistoryError(error.response?.data?.message || "Could not delete this contribution.")
        }
    }

    return (
        <main className="min-h-screen bg-ink text-cream">
            <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
                <Link to="/profile" className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-label text-cream-muted hover:text-cream">
                    <ArrowLeft size={14} aria-hidden /> Back to profile
                </Link>
                <motion.header initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="relative mt-8 overflow-hidden rounded-3xl border border-hair bg-ink-card p-7 sm:p-10">
                    <div aria-hidden className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
                    <Sparkles size={18} className="text-gold" aria-hidden />
                    <p className="mt-5 text-[10px] font-medium uppercase tracking-label text-gold">Everthen community</p>
                    <h1 className="mt-3 font-serif text-4xl text-cream sm:text-5xl">Your Voice Matters.</h1>
                    <p className="mt-4 max-w-2xl text-sm leading-7 text-cream-soft">
                        Every experience helps us grow. Share your thoughts, tell us what you love, and help us make EVERTHEN better.
                    </p>
                </motion.header>

                <section className="mt-10" aria-labelledby="share-heading">
                    <div className="mb-5">
                        <p className="text-[10px] font-medium uppercase tracking-label text-gold">A note to the team</p>
                        <h2 id="share-heading" className="mt-2 font-serif text-3xl text-cream">
                            {editing ? "Edit your contribution" : "Share your thoughts"}
                        </h2>
                    </div>
                    <FeedbackForm
                        key={editing?._id || "new"}
                        initialFeedback={editing}
                        onSubmit={handleSubmit}
                        onCancel={() => { setEditing(null); setFormError("") }}
                        submitting={submitting}
                        error={formError}
                        success={success}
                    />
                    {success && <p className="mt-3 flex items-center gap-2 text-xs text-success" role="status"><Heart size={13} aria-hidden />{success}</p>}
                </section>

                <div className="my-14 h-px bg-hair" />
                <FeedbackHistory
                    items={items}
                    loading={loadingHistory}
                    error={historyError}
                    pagination={pagination}
                    onPageChange={setPage}
                    onEdit={(feedback) => { setEditing(feedback); setSuccess(""); window.scrollTo({ top: 0, behavior: "smooth" }) }}
                    onDelete={handleDelete}
                />
            </div>
        </main>
    )
}
