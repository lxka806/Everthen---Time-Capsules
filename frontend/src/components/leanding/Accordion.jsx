import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'

export default function AccordionItem({ q, a, open, onToggle }) {
  return (
    <div className="border-b border-hair">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-6 py-6 text-left"
        aria-expanded={open}
      >
        <span className="font-serif text-xl text-cream sm:text-2xl">{q}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="shrink-0 text-gold"
        >
          <Plus size={20} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-3xl pb-7 text-[15px] leading-8 text-cream-soft">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}