import { Link } from 'react-router-dom'

export default function Wordmark({ to = '/', small = false }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded-md"
      aria-label="EVERTHEN home"
    >
      {/* Hourglass mark */}
      <svg
        width={small ? 22 : 26}
        height={small ? 22 : 26}
        viewBox="0 0 26 26"
        fill="none"
        className="text-gold transition-colors group-hover:text-gold-light"
        aria-hidden="true"
      >
        <path d="M6 2h14M6 24h14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M7 2c0 5 5 6 6 8v6c-1 2-6 3-6 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M19 2c0 5-5 6-6 8v6c1 2 6 3 6 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="13" cy="13" r="1" fill="currentColor" />
      </svg>
      <span className={`${small ? 'text-sm' : 'text-base'} font-medium tracking-[0.32em] text-cream`}>
        EVERTHEN
      </span>
    </Link>
  )
}