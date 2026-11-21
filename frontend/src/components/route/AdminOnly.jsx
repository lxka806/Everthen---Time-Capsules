import { Navigate } from "react-router-dom"
import { useAuth } from "../../context/useAuth"

export default function AdminOnly({ children }) {
    const { user, loading } = useAuth()

    if (loading) {
        return (
            <main className="min-h-screen bg-ink text-cream">
                <div className="mx-auto max-w-4xl px-5 py-16">
                    <div className="h-8 w-48 animate-pulse rounded bg-ink-card" />
                    <div className="mt-6 h-64 animate-pulse rounded-2xl bg-ink-card" />
                </div>
            </main>
        )
    }

    if (!user) {
        return <Navigate to="/login" replace />
    }

    if (user.role !== "admin") {
        return (
            <main className="min-h-screen bg-ink text-cream">
                <div className="mx-auto max-w-xl px-5 py-24 text-center">
                    <p className="text-[11px] font-medium uppercase tracking-label text-gold">
                        403 — Forbidden
                    </p>
                    <h1 className="mt-4 font-serif text-4xl text-cream">
                        This page is for administrators only.
                    </h1>
                    <p className="mt-4 text-[14px] leading-7 text-cream-soft">
                        If you believe this is a mistake, contact the team.
                    </p>
                </div>
            </main>
        )
    }

    return children
}