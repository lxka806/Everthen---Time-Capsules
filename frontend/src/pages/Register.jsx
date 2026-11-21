import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowLeft, Hourglass, Lock, Sparkles, Quote } from "lucide-react"
import { useAuth } from "../context/useAuth"

const fieldBase =
    "mt-2 w-full rounded-xl border border-hair bg-ink-soft px-4 py-3 text-[15px] text-cream placeholder:text-cream-muted outline-none transition-colors focus:border-gold/50 focus:bg-ink-card"

const labelBase =
    "block text-[11px] font-medium uppercase tracking-label text-cream-muted"

function Register() {
    const { register } = useAuth()
    const navigate = useNavigate()
    const [fullname, setFullname] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [submitting, setSubmitting] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()
        setError("")
        setSubmitting(true)
        try {
            await register({ fullname, email, password })
            navigate("/dashboard", { replace: true })
        } catch (registerError) {
            setError(
                registerError.response?.data?.message ||
                    "Could not create your account. Check your connection and try again."
            )
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <main className="min-h-screen bg-ink text-cream">
            <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">

                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-label text-cream-muted transition-colors hover:text-cream-soft"
                >
                    <ArrowLeft size={14} aria-hidden />
                    Back to home
                </Link>

                <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_440px] lg:gap-16 lg:items-center">

                    {/* ============================================================
                        LEFT — Brand panel (register-specific)
                    ============================================================ */}
                    <motion.aside
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className="relative hidden lg:block"
                    >
                        <div
                            aria-hidden
                            className="pointer-events-none absolute -left-16 top-0 h-80 w-80 rounded-full opacity-40 blur-3xl"
                            style={{
                                background:
                                    "radial-gradient(circle, rgba(184,154,106,0.35), transparent 70%)",
                            }}
                        />

                        <div className="relative max-w-md">
                            <p className="text-[11px] font-medium uppercase tracking-label text-gold">
                                Start your story
                            </p>

                            <h1 className="mt-5 font-serif text-4xl leading-[1.02] text-cream sm:text-5xl">
                                Your future self is{" "}
                                <span className="italic text-gold-light">
                                    waiting.
                                </span>
                            </h1>

                            <p className="mt-6 text-[14px] leading-7 text-cream-soft">
                                Create an account and begin writing the memories
                                you'll one day return to. Save letters, moments,
                                and the little things that matter.
                            </p>

                            {/* Hourglass mark */}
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

                            {/* How it works mini-list (honest, matches real features) */}
                            <ul className="mt-12 space-y-4 border-t border-hair pt-8">
                                <li className="flex items-start gap-3">
                                    <Sparkles
                                        size={14}
                                        className="mt-1 shrink-0 text-gold/70"
                                        aria-hidden
                                    />
                                    <span className="text-[13px] leading-6 text-cream-soft">
                                        Write letters to your future self.
                                    </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Sparkles
                                        size={14}
                                        className="mt-1 shrink-0 text-gold/70"
                                        aria-hidden
                                    />
                                    <span className="text-[13px] leading-6 text-cream-soft">
                                        Preserve photographs and videos.
                                    </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Lock
                                        size={14}
                                        className="mt-1 shrink-0 text-gold/70"
                                        aria-hidden
                                    />
                                    <span className="text-[13px] leading-6 text-cream-soft">
                                        Seal each capsule until the date you
                                        choose.
                                    </span>
                                </li>
                            </ul>

                            {/* Quote */}
                            <div className="mt-12 border-t border-hair pt-8">
                                <Quote size={18} className="text-gold/60" aria-hidden />
                                <p className="mt-4 font-serif text-xl leading-[1.55] text-cream-soft">
                                    "Today, you are writing a memory that tomorrow
                                    you will get to experience again."
                                </p>
                            </div>
                        </div>
                    </motion.aside>

                    {/* ============================================================
                        RIGHT — Register form
                    ============================================================ */}
                    <motion.section
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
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
                            <p className="text-[11px] font-medium uppercase tracking-label text-gold">
                                Create an account
                            </p>
                            <h2 className="mt-3 font-serif text-3xl leading-tight text-cream">
                                Start your archive.
                            </h2>
                            <p className="mt-2 text-[13px] text-cream-muted">
                                Save letters, memories, and moments for the
                                future.
                            </p>

                            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                                <label className="block">
                                    <span className={labelBase}>Full name</span>
                                    <input
                                        autoComplete="name"
                                        className={fieldBase}
                                        maxLength={50}
                                        minLength={2}
                                        onChange={(event) => setFullname(event.target.value)}
                                        placeholder="Your full name"
                                        required
                                        value={fullname}
                                    />
                                </label>

                                <label className="block">
                                    <span className={labelBase}>Email</span>
                                    <input
                                        autoComplete="email"
                                        className={fieldBase}
                                        onChange={(event) => setEmail(event.target.value)}
                                        placeholder="you@example.com"
                                        required
                                        type="email"
                                        value={email}
                                    />
                                </label>

                                <label className="block">
                                    <span className={labelBase}>Password</span>
                                    <input
                                        autoComplete="new-password"
                                        className={fieldBase}
                                        minLength={8}
                                        onChange={(event) => setPassword(event.target.value)}
                                        placeholder="••••••••"
                                        required
                                        type="password"
                                        value={password}
                                    />
                                    <span className="mt-2 block text-[11px] text-cream-muted">
                                        Use at least 8 characters.
                                    </span>
                                </label>

                                {error && (
                                    <div
                                        className="rounded-xl border border-warning/40 bg-warning/10 p-4 text-sm"
                                        role="alert"
                                    >
                                        <p className="font-medium text-warning">
                                            Could not create your account
                                        </p>
                                        <p className="mt-1 text-cream-soft">{error}</p>
                                    </div>
                                )}

                                <button
                                    className="w-full rounded-full bg-gold px-4 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-60"
                                    disabled={submitting}
                                    type="submit"
                                >
                                    {submitting ? "Creating account…" : "Create account"}
                                </button>
                            </form>

                            <p className="mt-6 border-t border-hair pt-6 text-center text-[13px] text-cream-muted">
                                Already have an account?{" "}
                                <Link
                                    className="font-medium text-gold-light transition-colors hover:text-gold"
                                    to="/login"
                                >
                                    Log in
                                </Link>
                            </p>
                        </div>
                    </motion.section>
                </div>
            </div>
        </main>
    )
}

export default Register