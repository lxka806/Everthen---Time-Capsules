import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import {
    ArrowLeft,
    MessageSquarePlus,
    Loader2,
    CheckCircle2,
    Trash2,
    AlertCircle,
} from "lucide-react"
import {
    submitFeedback,
    getMyFeedback,
    deleteFeedback,
    FEEDBACK_TYPES,
    FEEDBACK_LIMITS,
} from "../services/feedback"
import FeedbackTypePicker from "../components/feedback/FeedbackTypePicker"
import FeedbackStatusBadge from "../components/feedback/FeedbackStatusBadge"
import StarRating from "../components/feedback/StarRating"

const fieldBase =
    "w-full rounded-xl border border-hair bg-ink-soft px-4 py-3 text-[15px] text-cream placeholder:text-cream-muted outline-none transition-colors focus:border-gold/50 focus:bg-ink-card"

const labelBase =
    "block text-[11px] font-medium uppercase tracking-label text-cream-muted"

export default function Feedback() {
    const [type, setType] = useState("review")
    const [subject, setSubject] = useState("")
    const [message, setMessage] = useState("")
    const [rating, setRating] = useState(0)
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")

    const [mine, setMine] = useState([])
    const [mineLoading, setMineLoading] = useState(true)
    const [mineError, setMineError] = useState("")

    async function loadMine() {
        setMineLoading(true)
        setMineError("")
        try {
            const data = await getMyFeedback()
            setMine(data.feedback || [])
        } catch (err) {
            setMineError(
                err.response?.data?.message || "Could not load your feedback."
            )
        } finally {
            setMineLoading(false)
        }
    }

    useEffect(() => {
        loadMine()
    }, [])

    const subjectLen = subject.trim().length
    const messageLen = message.trim().length
    const subjectTooShort = subjectLen > 0 && subjectLen < FEEDBACK_LIMITS.subject.min
    const messageTooShort = messageLen > 0 && messageLen < FEEDBACK_LIMITS.message.min
    const canSubmit =
        subjectLen >= FEEDBACK_LIMITS.subject.min &&
        messageLen >= FEEDBACK_LIMITS.message.min &&
        !submitting

    async function handleSubmit(e) {
        e.preventDefault()
        setError("")
        setSuccess("")

        const cleanSubject = subject.trim()
        const cleanMessage = message.trim()

        if (!cleanSubject || !cleanMessage) {
            setError("Subject and message are required.")
            return
        }
        if (cleanSubject.length < FEEDBACK_LIMITS.subject.min) {
            setError(
                `Subject must be at least ${FEEDBACK_LIMITS.subject.min} characters.`
            )
            return
        }
        if (cleanMessage.length < FEEDBACK_LIMITS.message.min) {
            setError(
                `Message must be at least ${FEEDBACK_LIMITS.message.min} characters.`
            )
            return
        }

        setSubmitting(true)
        try {
            await submitFeedback({
                type,
                subject: cleanSubject,
                message: cleanMessage,
                rating: rating || undefined,
            })
            setSubject("")
            setMessage("")
            setRating(0)
            setType("review")
            setSuccess("Thank you — your feedback was submitted.")
            loadMine()
        } catch (err) {
            setError(
                err.response?.data?.message ||
                    "Could not submit your feedback. Please try again."
            )
        } finally {
            setSubmitting(false)
        }
    }

    async function handleDelete(id) {
        if (!window.confirm("Delete this feedback permanently?")) return
        try {
            await deleteFeedback(id)
            setMine((prev) => prev.filter((f) => f._id !== id))
        } catch (err) {
            setMineError(
                err.response?.data?.message || "Could not delete this feedback."
            )
        }
    }

    return (
        <main className="min-h-screen bg-ink text-cream">
            <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
                <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-label text-cream-muted hover:text-cream-soft"
                >
                    <ArrowLeft size={14} aria-hidden />
                    Back to dashboard
                </Link>

                <motion.header
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-8"
                >
                    <p className="text-[11px] font-medium uppercase tracking-label text-gold">
                        Share your feedback
                    </p>
                    <h1 className="mt-4 font-serif text-4xl text-cream sm:text-5xl">
                        Help us make Time Capsule better.
                    </h1>
                    <p className="mt-4 max-w-xl text-[14px] leading-7 text-cream-soft">
                        Your ideas, suggestions and reports help improve the
                        experience for everyone.
                    </p>
                </motion.header>

                <form onSubmit={handleSubmit} className="mt-10 space-y-6">
                    <section>
                        <p className={labelBase}>Feedback type</p>
                        <div className="mt-3">
                            <FeedbackTypePicker value={type} onChange={setType} />
                        </div>
                    </section>

                    <label className="block">
                        <span className={labelBase}>Subject</span>
                        <input
                            className={`mt-2 ${fieldBase} ${
                                subjectTooShort ? "border-warning/50" : ""
                            }`}
                            maxLength={FEEDBACK_LIMITS.subject.max}
                            placeholder="What is your feedback about?"
                            onChange={(e) => setSubject(e.target.value)}
                            required
                            value={subject}
                        />
                        <span
                            className={`mt-1 block text-right text-[10px] ${
                                subjectTooShort ? "text-warning" : "text-cream-muted"
                            }`}
                        >
                            {subject.length}/{FEEDBACK_LIMITS.subject.max}
                            {subjectTooShort && (
                                <> · at least {FEEDBACK_LIMITS.subject.min} characters</>
                            )}
                        </span>
                    </label>

                    <label className="block">
                        <span className={labelBase}>Message</span>
                        <textarea
                            className={`mt-2 ${fieldBase} min-h-40 resize-y ${
                                messageTooShort ? "border-warning/50" : ""
                            }`}
                            maxLength={FEEDBACK_LIMITS.message.max}
                            placeholder="Tell us more…"
                            onChange={(e) => setMessage(e.target.value)}
                            required
                            value={message}
                        />
                        <span
                            className={`mt-1 block text-right text-[10px] ${
                                messageTooShort ? "text-warning" : "text-cream-muted"
                            }`}
                        >
                            {message.length}/{FEEDBACK_LIMITS.message.max}
                            {messageTooShort && (
                                <> · at least {FEEDBACK_LIMITS.message.min} characters</>
                            )}
                        </span>
                    </label>

                    <div>
                        <p className={labelBase}>Rating (optional)</p>
                        <div className="mt-2">
                            <StarRating value={rating} onChange={setRating} />
                        </div>
                    </div>

                    {error && (
                        <div
                            role="alert"
                            className="flex items-start gap-2 rounded-xl border border-warning/40 bg-warning/10 p-4 text-sm"
                        >
                            <AlertCircle
                                size={16}
                                className="mt-0.5 shrink-0 text-warning"
                            />
                            <div>
                                <p className="font-medium text-warning">
                                    Could not submit
                                </p>
                                <p className="mt-1 text-cream-soft">{error}</p>
                            </div>
                        </div>
                    )}
                    {success && (
                        <div
                            role="status"
                            className="flex items-center gap-2 rounded-xl border border-success/40 bg-success/10 p-4 text-sm text-cream"
                        >
                            <CheckCircle2 size={16} className="text-[#9DBBA8]" />
                            {success}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={!canSubmit}
                        className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {submitting ? (
                            <Loader2 size={14} className="animate-spin" />
                        ) : (
                            <MessageSquarePlus size={14} />
                        )}
                        {submitting ? "Submitting…" : "Submit feedback"}
                    </button>
                </form>

                <section className="mt-16">
                    <h2 className="font-serif text-2xl text-cream sm:text-3xl">
                        Your submissions
                    </h2>
                    <p className="mt-2 text-[13px] text-cream-muted">
                        Track status and read admin responses.
                    </p>

                    {mineLoading && (
                        <div className="mt-6 space-y-3">
                            {[0, 1, 2].map((i) => (
                                <div
                                    key={i}
                                    className="h-24 animate-pulse rounded-2xl border border-hair bg-ink-card"
                                />
                            ))}
                        </div>
                    )}

                    {!mineLoading && mineError && (
                        <div
                            role="alert"
                            className="mt-4 rounded-xl border border-warning/40 bg-warning/10 p-4 text-sm text-cream-soft"
                        >
                            {mineError}
                        </div>
                    )}

                    {!mineLoading && !mineError && mine.length === 0 && (
                        <div className="mt-6 rounded-2xl border border-dashed border-hair bg-ink-soft p-10 text-center">
                            <p className="font-serif text-xl text-cream">
                                Nothing submitted yet.
                            </p>
                            <p className="mt-2 text-[13px] text-cream-muted">
                                Your feedback will appear here after your first
                                submission.
                            </p>
                        </div>
                    )}

                    <AnimatePresence initial={false}>
                        {!mineLoading && mine.length > 0 && (
                            <ul className="mt-6 space-y-3">
                                {mine.map((f) => (
                                    <motion.li
                                        key={f._id}
                                        layout
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -8 }}
                                        className="rounded-2xl border border-hair bg-ink-card p-5"
                                    >
                                        <div className="flex flex-wrap items-start justify-between gap-3">
                                            <div className="min-w-0">
                                                <p className="text-[10px] uppercase tracking-label text-cream-muted">
                                                    {FEEDBACK_TYPES.find(
                                                        (t) => t.id === f.type
                                                    )?.label || f.type}
                                                </p>
                                                <h3 className="mt-1 font-serif text-lg text-cream">
                                                    {f.subject}
                                                </h3>
                                            </div>
                                            <FeedbackStatusBadge status={f.status} />
                                        </div>

                                        <p className="mt-3 whitespace-pre-wrap text-[13px] leading-7 text-cream-soft">
                                            {f.message}
                                        </p>

                                        {f.rating ? (
                                            <div className="mt-3">
                                                <StarRating value={f.rating} readOnly />
                                            </div>
                                        ) : null}

                                        {f.adminResponse && (
                                            <div className="mt-4 rounded-xl border border-gold/20 bg-gold-subtle p-4">
                                                <p className="text-[10px] uppercase tracking-label text-gold">
                                                    Response from the team
                                                </p>
                                                <p className="mt-2 whitespace-pre-wrap text-[13px] leading-7 text-cream">
                                                    {f.adminResponse}
                                                </p>
                                            </div>
                                        )}

                                        <div className="mt-4 flex items-center justify-between gap-3 border-t border-hair pt-3 text-[11px] text-cream-muted">
                                            <span>
                                                {new Date(f.createdAt).toLocaleString()}
                                            </span>
                                            {f.status === "pending" && (
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(f._id)}
                                                    className="inline-flex items-center gap-1.5 rounded-full border border-warning/30 px-3 py-1.5 text-[10px] font-medium uppercase tracking-label text-warning hover:bg-warning/10"
                                                >
                                                    <Trash2 size={11} /> Delete
                                                </button>
                                            )}
                                        </div>
                                    </motion.li>
                                ))}
                            </ul>
                        )}
                    </AnimatePresence>
                </section>
            </div>
        </main>
    )
}