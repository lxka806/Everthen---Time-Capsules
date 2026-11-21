import { Star } from "lucide-react"

export default function StarRating({ value = 0, onChange, readOnly = false }) {
    return (
        <div className="flex items-center gap-1" role="radiogroup" aria-label="Rating">
            {[1, 2, 3, 4, 5].map((n) => {
                const active = n <= value
                return (
                    <button
                        key={n}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        disabled={readOnly}
                        onClick={() => !readOnly && onChange?.(n)}
                        className={`rounded-md p-1 transition-colors ${
                            readOnly ? "cursor-default" : "hover:bg-ink-soft"
                        }`}
                    >
                        <Star
                            size={18}
                            className={active ? "fill-gold text-gold" : "text-cream-muted"}
                        />
                    </button>
                )
            })}
        </div>
    )
}