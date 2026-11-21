import API from "./api"

// ============ USER ============

export async function submitFeedback(payload) {
    const { data } = await API.post("/feedback", payload)
    return data
}

export async function getMyFeedback() {
    const { data } = await API.get("/feedback/my")
    return data
}

export async function getFeedbackById(id) {
    const { data } = await API.get(`/feedback/${id}`)
    return data
}

export async function updateFeedback(id, payload) {
    const { data } = await API.put(`/feedback/${id}`, payload)
    return data
}

export async function deleteFeedback(id) {
    const { data } = await API.delete(`/feedback/${id}`)
    return data
}

// ============ ADMIN ============

export async function getAdminFeedback(params = {}) {
    const { data } = await API.get("/admin/feedback", { params })
    return data
}

export async function getAdminFeedbackStats() {
    const { data } = await API.get("/admin/feedback/stats")
    return data
}

export async function updateFeedbackStatus(id, status) {
    const { data } = await API.patch(`/admin/feedback/${id}/status`, { status })
    return data
}

export async function respondToFeedback(id, adminResponse) {
    const { data } = await API.patch(`/admin/feedback/${id}/respond`, { adminResponse })
    return data
}

export async function featureFeedback(id) {
    const { data } = await API.patch(`/admin/feedback/${id}/feature`)
    return data
}

export async function deleteAdminFeedback(id) {
    const { data } = await API.delete(`/admin/feedback/${id}`)
    return data
}

// ============ SHARED ============

export const FEEDBACK_TYPES = [
    { id: "review", label: "Review", description: "Share your experience" },
    { id: "suggestion", label: "Suggestion", description: "An idea to improve" },
    { id: "bug", label: "Bug report", description: "Something went wrong" },
    { id: "other", label: "Other", description: "Anything else" },
]

// These MUST match backend/models/Feedback.js
export const FEEDBACK_LIMITS = {
    subject: { min: 3, max: 120 },
    message: { min: 10, max: 5000 },
}

export const FEEDBACK_STATUS = {
    pending: { label: "Pending", style: "text-gold border-gold/40" },
    under_review: { label: "Under review", style: "text-cream border-hair" },
    resolved: { label: "Resolved", style: "text-[#9DBBA8] border-success/50" },
    rejected: { label: "Rejected", style: "text-[#C28B7C] border-warning/50" },
}

export function typeLabel(id) {
    return FEEDBACK_TYPES.find((t) => t.id === id)?.label || id
}