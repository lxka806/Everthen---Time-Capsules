import { FEEDBACK_STATUS } from "../../services/feedback"

export default function FeedbackStatusBadge({ status }) {
    const s = FEEDBACK_STATUS[status] || {
        label: status || "Unknown",
        style: "text-cream border-hair",
    }
    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium uppercase tracking-label ${s.style}`}
        >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {s.label}
        </span>
    )
}