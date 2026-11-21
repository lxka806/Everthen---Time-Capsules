import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
    Menu,
    X,
    MessageSquarePlus,
    ShieldCheck,
    LayoutDashboard,
    User,
    LogOut,
    ChevronDown,
} from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import Wordmark from './brand/Wordmark'
import { useAuth } from '../context/useAuth'

const SECTIONS = [
    { label: 'Home', hash: 'top' },
    { label: 'How It Works', hash: 'how-it-works' },
    { label: 'Features', hash: 'features' },
    { label: 'About', hash: 'about' },
    { label: 'FAQ', hash: 'faq' },
]

function useClickOutside(ref, handler) {
    useEffect(() => {
        function onDoc(e) {
            if (!ref.current || ref.current.contains(e.target)) return
            handler()
        }
        document.addEventListener('mousedown', onDoc)
        return () => document.removeEventListener('mousedown', onDoc)
    }, [ref, handler])
}

export default function NavBar() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const { user, logout } = useAuth()
    const location = useLocation()
    const navigate = useNavigate()
    const [logoutError, setLogoutError] = useState('')
    const isHome = location.pathname === '/'
    const isAdmin = user?.role === 'admin'
    const menuRef = useRef(null)

    useClickOutside(menuRef, () => setMenuOpen(false))

    // Close menus on route change
    useEffect(() => {
        setMobileOpen(false)
        setMenuOpen(false)
    }, [location.pathname])

    const handleLogout = async () => {
        setLogoutError('')
        setMenuOpen(false)
        try {
            await logout()
            navigate('/login')
        } catch (error) {
            setLogoutError(
                error.response?.data?.message || 'Could not log out. Please try again.'
            )
        }
    }

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const goto = (hash) => (e) => {
        if (!isHome) return
        e.preventDefault()
        if (hash === 'top') window.scrollTo({ top: 0, behavior: 'smooth' })
        else
            document
                .getElementById(hash)
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    const initials = user?.fullname?.[0]?.toUpperCase() || '?'

    const navItemClass = (active) =>
        `text-[13px] font-medium tracking-wide transition-colors ${
            active ? 'text-cream' : 'text-cream-soft hover:text-cream'
        }`

    return (
        <header
            className={`sticky top-0 z-40 w-full border-b transition-all duration-500 ${
                scrolled
                    ? 'border-hair bg-ink/85 backdrop-blur-xl'
                    : 'border-transparent bg-transparent'
            }`}
        >
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
                <div className="flex items-center gap-10">
                    <Wordmark />

                    <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
                        {SECTIONS.map((s) => (
                            <Link
                                key={s.hash}
                                to={isHome ? `#${s.hash}` : `/#${s.hash}`}
                                onClick={goto(s.hash)}
                                className={navItemClass(false)}
                            >
                                {s.label}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="hidden items-center gap-3 md:flex">
                    {/* Not logged in */}
                    {!user && (
                        <>
                            <Link to="/login" className={navItemClass(location.pathname === '/login')}>
                                Login
                            </Link>
                            <Link
                                to="/register"
                                className="rounded-full bg-gold px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-gold-light"
                            >
                                Create Your Capsule
                            </Link>
                        </>
                    )}

                    {/* Logged in */}
                    {user && (
                        <>
                            <Link
                                to="/capsules/new"
                                className="rounded-full bg-gold px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-gold-light"
                            >
                                New Capsule
                            </Link>

                            {/* Avatar dropdown */}
                            <div className="relative" ref={menuRef}>
                                <button
                                    type="button"
                                    onClick={() => setMenuOpen((v) => !v)}
                                    className="flex items-center gap-2 rounded-full border border-hair bg-ink-soft py-1.5 pl-1.5 pr-3 transition-colors hover:border-gold/40 hover:bg-ink-card"
                                    aria-haspopup="menu"
                                    aria-expanded={menuOpen}
                                >
                                    <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 bg-ink-card">
                                        <span className="font-serif text-sm text-gold-light">
                                            {initials}
                                        </span>
                                    </span>
                                    <span className="hidden max-w-[120px] truncate text-[12px] font-medium text-cream lg:block">
                                        {user.fullname?.split(' ')[0] || 'Account'}
                                    </span>
                                    <ChevronDown
                                        size={14}
                                        className={`text-cream-muted transition-transform ${
                                            menuOpen ? 'rotate-180' : ''
                                        }`}
                                    />
                                </button>

                                <AnimatePresence>
                                    {menuOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -6, scale: 0.98 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: -6, scale: 0.98 }}
                                            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                                            role="menu"
                                            className="absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-hair bg-ink-card shadow-2xl"
                                        >
                                            {/* User header */}
                                            <div className="border-b border-hair px-4 py-3">
                                                <p className="truncate text-[13px] font-medium text-cream">
                                                    {user.fullname}
                                                </p>
                                                <p className="truncate text-[11px] text-cream-muted">
                                                    {user.email}
                                                </p>
                                            </div>

                                            <div className="p-2">
                                                <MenuLink to="/dashboard" icon={LayoutDashboard}>
                                                    Dashboard
                                                </MenuLink>
                                                <MenuLink to="/profile" icon={User}>
                                                    Profile
                                                </MenuLink>
                                                <MenuLink to="/feedback" icon={MessageSquarePlus}>
                                                    Share Feedback
                                                </MenuLink>

                                                {isAdmin && (
                                                    <>
                                                        <div className="my-1 h-px bg-hair" />
                                                        <MenuLink to="/admin/feedback" icon={ShieldCheck}>
                                                            Admin Feedback
                                                        </MenuLink>
                                                    </>
                                                )}

                                                <div className="my-1 h-px bg-hair" />

                                                <button
                                                    type="button"
                                                    onClick={handleLogout}
                                                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-[13px] text-cream-soft transition-colors hover:bg-ink-soft hover:text-cream"
                                                    role="menuitem"
                                                >
                                                    <LogOut size={15} className="text-cream-muted" />
                                                    Log out
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </>
                    )}
                </div>

                {/* Mobile trigger */}
                <button
                    className="rounded-md p-2 text-cream hover:bg-ink-soft md:hidden"
                    onClick={() => setMobileOpen((v) => !v)}
                    aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={mobileOpen}
                >
                    {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* Mobile drawer */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden border-t border-hair bg-ink-soft md:hidden"
                    >
                        <div className="flex flex-col gap-1 px-5 py-4">
                            {SECTIONS.map((s) => (
                                <Link
                                    key={s.hash}
                                    to={isHome ? `#${s.hash}` : `/#${s.hash}`}
                                    onClick={(e) => {
                                        goto(s.hash)(e)
                                        setMobileOpen(false)
                                    }}
                                    className="rounded-md px-2 py-3 text-sm text-cream-soft hover:bg-ink-card hover:text-cream"
                                >
                                    {s.label}
                                </Link>
                            ))}

                            <div className="mt-3 flex flex-col gap-2 border-t border-hair pt-4">
                                {user ? (
                                    <>
                                        <div className="mb-2 flex items-center gap-3 rounded-lg bg-ink-card px-3 py-3">
                                            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-ink-soft">
                                                <span className="font-serif text-sm text-gold-light">
                                                    {initials}
                                                </span>
                                            </span>
                                            <div className="min-w-0">
                                                <p className="truncate text-[13px] font-medium text-cream">
                                                    {user.fullname}
                                                </p>
                                                <p className="truncate text-[11px] text-cream-muted">
                                                    {user.email}
                                                </p>
                                            </div>
                                        </div>

                                        <MobileLink to="/dashboard" icon={LayoutDashboard}>
                                            Dashboard
                                        </MobileLink>
                                        <MobileLink to="/profile" icon={User}>
                                            Profile
                                        </MobileLink>
                                        <MobileLink to="/feedback" icon={MessageSquarePlus}>
                                            Share Feedback
                                        </MobileLink>
                                        {isAdmin && (
                                            <MobileLink to="/admin/feedback" icon={ShieldCheck}>
                                                Admin Feedback
                                            </MobileLink>
                                        )}

                                        <button
                                            type="button"
                                            onClick={handleLogout}
                                            className="flex items-center gap-2 rounded-md px-2 py-3 text-left text-sm text-cream-soft hover:bg-ink-card hover:text-cream"
                                        >
                                            <LogOut size={16} className="text-cream-muted" />
                                            Log out
                                        </button>

                                        <Link
                                            to="/capsules/new"
                                            onClick={() => setMobileOpen(false)}
                                            className="mt-2 rounded-full bg-gold px-5 py-3 text-center text-[12px] font-semibold uppercase tracking-[0.14em] text-ink"
                                        >
                                            New Capsule
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            to="/login"
                                            onClick={() => setMobileOpen(false)}
                                            className="rounded-md px-2 py-3 text-sm text-cream-soft hover:bg-ink-card hover:text-cream"
                                        >
                                            Login
                                        </Link>
                                        <Link
                                            to="/register"
                                            onClick={() => setMobileOpen(false)}
                                            className="rounded-full bg-gold px-5 py-3 text-center text-[12px] font-semibold uppercase tracking-[0.14em] text-ink"
                                        >
                                            Create Your Capsule
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {logoutError && (
                <p className="px-5 pb-3 text-right text-sm text-red-300" role="alert">
                    {logoutError}
                </p>
            )}
        </header>
    )
}

function MenuLink({ to, icon: Icon, children }) {
    return (
        <Link
            to={to}
            role="menuitem"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] text-cream-soft transition-colors hover:bg-ink-soft hover:text-cream"
        >
            <Icon size={15} className="text-cream-muted" />
            {children}
        </Link>
    )
}

function MobileLink({ to, icon: Icon, children }) {
    return (
        <Link
            to={to}
            className="flex items-center gap-2 rounded-md px-2 py-3 text-sm text-cream-soft hover:bg-ink-card hover:text-cream"
        >
            <Icon size={16} className="text-cream-muted" />
            {children}
        </Link>
    )
}