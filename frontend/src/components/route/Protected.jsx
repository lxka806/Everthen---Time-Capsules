import { Navigate, useLocation } from "react-router-dom"
import { useAuth } from "../../context/useAuth"

export default function Protected({ children }) {
    const { user, loading } = useAuth()
    const location = useLocation()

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
        return <Navigate to="/login" replace state={{ from: location }} />
    }

    return children
}