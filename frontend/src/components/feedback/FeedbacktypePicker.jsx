import { motion } from "framer-motion"
import { FEEDBACK_TYPES } from "../../services/feedback"

export default function FeedbackTypePicker({ value, onChange }) {
    return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {FEEDBACK_TYPES.map((t) => {
                const active = value === t.id
                return (
                    <motion.button
                        key={t.id}
                        type="button"
                        onClick={() => onChange(t.id)}
                        whileTap={{ scale: 0.98 }}
                        className={`rounded-xl border px-4 py-4 text-left transition-colors ${
                            active
                                ? "border-gold/70 bg-gold-subtle"
                                : "border-hair bg-ink-card hover:border-gold/30"
                        }`}
                        aria-pressed={active}
                    >
                        <span
                            className={`block text-[13px] font-medium ${
                                active ? "text-gold-light" : "text-cream"
                            }`}
                        >
                            {t.label}
                        </span>
                        <span className="mt-1 block text-[11px] text-cream-muted">
                            {t.description}
                        </span>
                    </motion.button>
                )
            })}
        </div>
    )
}