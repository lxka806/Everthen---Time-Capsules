import { useEffect, useMemo, useState } from "react"
import { AuthContext } from "./AuthContext"
import API from "../services/api"

export default function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [authError, setAuthError] = useState("")

    useEffect(() => {
        let isCurrent = true

        API.get("/auth/profile")
            .then(({ data }) => {
                if (isCurrent) setUser(data.user)
            })
            .catch((error) => {
                if (!isCurrent) return
                if (error.response?.status !== 401) {
                    setAuthError(error.response?.data?.message || "Could not connect to the server.")
                }
            })
            .finally(() => {
                if (isCurrent) setLoading(false)
            })

        return () => {
            isCurrent = false
        }
    }, [])

    const value = useMemo(() => ({
        user,
        loading,
        authError,
        async login(credentials) {
            const { data } = await API.post("/auth/login", credentials)
            setUser(data.user)
            setAuthError("")
            return data.user
        },
        async register(details) {
            const { data } = await API.post("/auth/register", details)
            setUser(data.user)
            setAuthError("")
            return data.user
        },
        async logout() {
            await API.post("/auth/logout")
            setUser(null)
        }
    }), [user, loading, authError])

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}