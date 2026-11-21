import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import AuthProvider from "./context/AuthProvider"
import { useAuth } from "./context/useAuth"
import ProtectedRoute from "./components/ProtectedRoute"
import NavBar from "./components/NavBar"
import Home from "./pages/Home"
import CapsuleDetails from "./pages/CapsuleDetails"
import CreateCapsule from "./pages/CreateCapsule"
import Dashboard from "./pages/Dashboard"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Profile from "./pages/Profile"
import Feedback from "./pages/Feedback"
import AdminFeedback from "./pages/admin/AdminFeedback"
import Protected from "./components/route/Protected"
import AdminOnly from "./components/route/AdminOnly"



function AppRoutes() {
    const { authError } = useAuth()

    return (
        <>
            <NavBar />
            {authError && (
                <p className="mx-auto mt-4 max-w-6xl px-4 text-sm text-red-700" role="alert">
                    {authError}
                </p>
            )}
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                <Route path="/createCapsule" element={<ProtectedRoute><CreateCapsule /></ProtectedRoute>} />
                <Route path="/capsules/new" element={<ProtectedRoute><CreateCapsule /></ProtectedRoute>} />
                <Route path="/capsules/:id" element={<ProtectedRoute><CapsuleDetails /></ProtectedRoute>} />
                <Route path="/capsuleDetails" element={<Navigate to="/dashboard" replace />} />
                <Route path="/feedback" element={<Feedback />}/>
                <Route
    path="/feedback"
    element={
        <Protected>
            <Feedback />
        </Protected>
    }
/>
<Route
    path="/admin/feedback"
    element={
        <AdminOnly>
            <AdminFeedback />
        </AdminOnly>
    }
/>
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </>
    )
}

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <AppRoutes />
            </AuthProvider>
        </BrowserRouter>
    )
}

export default App