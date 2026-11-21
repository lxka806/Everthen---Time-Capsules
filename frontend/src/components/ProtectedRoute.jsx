import { Navigate, useLocation } from "react-router-dom"
import { useAuth } from "../context/useAuth"

export default function ProtectedRoute({ children }) {
    const { user, loading } = useAuth()
    const location = useLocation()

    if (loading) {
        return <p className="p-8 text-center text-slate-600" role="status">Checking your session…</p>
    }

    if (!user) {
        return <Navigate to="/login" replace state={{ from: location }} />
    }

    return children
}