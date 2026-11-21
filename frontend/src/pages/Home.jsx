import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Lock, Image as ImageIcon, Video, Bell, FileText, ChevronDown } from 'lucide-react'

import LandingFooter from '../components/leanding/Footer'
import SectionLabel from '../components/leanding/SectionLable'
import Reveal from '../components/leanding/Reveal'
import AccordionItem from '../components/leanding/Accordion'
import IllustrativeCountdown from '../components/leanding/IllustrativeCountdown'
import { useAuth } from '../context/useAuth'

const HOW_STEPS = [
  { n: '01', title: 'Write', body: 'Put your thoughts into words. Write a letter to your future self or someone important to you.' },
  { n: '02', title: 'Preserve', body: 'Add photographs, videos and memories that you never want to lose.' },
  { n: '03', title: 'Seal', body: 'Choose the date when your capsule will become available. Until then, your memories remain locked.' },
  { n: '04', title: 'Rediscover', body: 'When the moment arrives, return to your memories and experience the past from a completely different perspective.' },
]

const FEATURES = [
  { icon: FileText, title: 'Letters to your future self', body: 'Write something meaningful today and let time deliver it back.' },
  { icon: ImageIcon, title: 'Photo memories', body: 'Preserve the images you never want to lose.' },
  { icon: Video, title: 'Video memories', body: 'Keep voices, places, and moments alive.' },
  { icon: Lock, title: 'Private by default', body: 'Only you can access your capsules. Locked capsules stay locked.' },
  { icon: Bell, title: 'Future openings', body: 'Return to your capsule when its opening date arrives.' },
]

const FAQS = [
  { q: 'What exactly is EVERTHEN?', a: 'EVERTHEN is a private digital time capsule platform. You write letters, save photographs and videos, seal them, and open them at a future date you choose.' },
  { q: 'How does a time capsule work?', a: 'You create a capsule with a letter and optional media, then set an opening date in the future. Until that date, the capsule remains sealed and its contents are not shown to you through the app.' },
  { q: 'Can I add photographs and videos?', a: 'Yes. You can add photo and video links alongside your written letter.' },
  { q: 'Can I open my capsule before its opening date?', a: 'No. The application controls the opening date on the server. Even if your local clock is changed, a capsule cannot be opened early.' },
  { q: 'Can I create multiple capsules?', a: 'Yes. You can create as many capsules as you like, each with its own opening date.' },
  { q: 'Are my letters private?', a: 'Yes. Capsules are private to their owners. Only the account that created a capsule can view it.' },
  { q: 'What happens when my capsule becomes available?', a: 'When its opening date arrives, your capsule becomes available to open and its letter and media become visible to you.' },
  { q: 'Can I delete a capsule?', a: 'Yes, where supported, you can remove a capsule from your account.' },
]

export default function Home() {
  const { user } = useAuth()
  const [openFaq, setOpenFaq] = useState(0)
  const location = useLocation()

  // Deep-link support for /#how-it-works etc.
  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.slice(1)
    const el = document.getElementById(id)
    if (el) {
      const timeoutId = window.setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 60)
      return () => window.clearTimeout(timeoutId)
    }
  }, [location.hash])

  const ctaPrimary = user ? '/capsules/new' : '/register'
  const ctaPrimaryLabel = user ? 'Create a Capsule' : 'Create Your First Capsule'

  return (
    <>
      <main className="bg-ink text-cream">
        {/* ============ HERO ============ */}
        <section id="top" className="relative isolate overflow-hidden">
          {/* Cinematic background composition (pure CSS, no external asset dependency) */}
          <div aria-hidden className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink to-ink-soft" />
            <div
              className="absolute inset-0 opacity-70"
              style={{
                background:
                  'radial-gradient(circle at 72% 30%, rgba(184,154,106,0.22), transparent 45%), radial-gradient(circle at 20% 85%, rgba(184,154,106,0.10), transparent 50%)',
              }}
            />
            {/* subtle dust particles */}
            <div className="absolute inset-0 opacity-40">
              {[...Array(18)].map((_, i) => (
                <span
                  key={i}
                  className="absolute rounded-full bg-gold/40"
                  style={{
                    width: `${2 + (i % 3)}px`,
                    height: `${2 + (i % 3)}px`,
                    left: `${(i * 53) % 100}%`,
                    top: `${(i * 37) % 100}%`,
                    filter: 'blur(0.5px)',
                  }}
                />
              ))}
            </div>
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
          </div>

          <div className="mx-auto flex min-h-[86vh] max-w-7xl flex-col justify-center px-5 py-24 sm:px-8 sm:py-32">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-[11px] font-medium uppercase tracking-label text-gold"
            >
              A place for your future memories
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-4xl font-serif text-5xl leading-[1.02] tracking-tight text-cream sm:text-7xl lg:text-8xl"
            >
              Some things are{' '}
              <span className="italic text-gold-light">worth waiting for.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 max-w-xl text-base leading-8 text-cream-soft sm:text-lg"
            >
              Write a letter to your future self. Preserve the moments that matter. Seal them away and rediscover them when the time is right.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-11 flex flex-wrap items-center gap-3"
            >
              <Link
                to={ctaPrimary}
                className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-gold-light"
              >
                {ctaPrimaryLabel}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href="#how-it-works"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="inline-flex items-center gap-2 rounded-full border border-hair px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-cream transition-colors hover:border-gold/50 hover:text-gold-light"
              >
                Discover How It Works
              </a>
            </motion.div>

            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="mt-20 inline-flex items-center gap-2 text-[11px] uppercase tracking-label text-cream-muted transition-colors hover:text-cream-soft"
            >
              <ChevronDown size={14} className="animate-scroll-pulse" />
              Scroll to begin
            </a>
          </div>
        </section>

        {/* ============ EMOTIONAL INTRODUCTION / ABOUT ============ */}
        <section id="about" className="border-t border-hair">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[1.2fr_1fr]">
            <Reveal>
              <SectionLabel>Time is precious</SectionLabel>
              <h2 className="mt-6 font-serif text-4xl leading-[1.05] text-cream sm:text-6xl">
                What if you could send a message through time?
              </h2>
              <div className="mt-10 max-w-xl space-y-6 text-[15px] leading-8 text-cream-soft">
                <p>
                  Life moves faster than we realize. The thoughts we have today, the dreams we chase, the people we love and the moments we wish would last forever deserve to be remembered.
                </p>
                <p>
                  EVERTHEN gives you a place to preserve those moments and send them into your future.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-hair bg-ink-card">
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 40% 25%, rgba(213,183,126,0.28), transparent 55%), radial-gradient(circle at 80% 90%, rgba(184,154,106,0.18), transparent 45%)',
                  }}
                />
                {/* Decorative envelope illustration */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative h-40 w-64 rotate-[-6deg] rounded-md border border-gold/40 bg-ink-soft/80 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
                    <div className="absolute inset-x-0 top-0 h-20 border-b border-gold/30 bg-gradient-to-b from-gold/10 to-transparent [clip-path:polygon(0_0,100%_0,50%_100%)]" />
                    <div className="absolute bottom-5 left-1/2 h-px w-24 -translate-x-1/2 bg-gold/40" />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============ HOW IT WORKS ============ */}
        <section id="how-it-works" className="border-t border-hair bg-ink-soft">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
            <Reveal>
              <SectionLabel>The journey</SectionLabel>
              <h2 className="mt-6 max-w-2xl font-serif text-4xl leading-[1.05] text-cream sm:text-6xl">
                Four steps. One moment in time.
              </h2>
            </Reveal>

            <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-hair bg-hair sm:grid-cols-2 lg:grid-cols-4">
              {HOW_STEPS.map((step, i) => (
                <Reveal key={step.n} delay={i * 0.08} className="h-full">
                  <div className="h-full bg-ink-card p-8 transition-colors duration-500 hover:bg-ink-raised">
                    <div className="font-serif text-5xl text-gold/70">{step.n}</div>
                    <h3 className="mt-6 font-serif text-2xl text-cream">{step.title}</h3>
                    <p className="mt-3 text-[14px] leading-7 text-cream-soft">{step.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============ FEATURE — DEAR FUTURE ME ============ */}
        <section className="border-t border-hair">
          <div className="mx-auto grid max-w-7xl gap-16 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <SectionLabel>Letters to your future self</SectionLabel>
              <h2 className="mt-6 font-serif text-4xl leading-[1.05] text-cream sm:text-6xl">
                Dear future me…
              </h2>
              <p className="mt-8 max-w-xl text-[15px] leading-8 text-cream-soft">
                Who will you become? What will change? What dreams will come true? Write it all down. Your future self might have a lot to say about it.
              </p>
              <Link
                to={ctaPrimary}
                className="mt-10 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-gold-light"
              >
                Write Your First Letter
                <ArrowRight size={15} />
              </Link>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute -inset-6 -z-10 rounded-3xl blur-3xl"
                  style={{ background: 'radial-gradient(circle, rgba(184,154,106,0.16), transparent 60%)' }}
                />
                <div className="rounded-2xl border border-hair bg-[#1a1712] p-8 shadow-2xl">
                  <div className="flex items-center justify-between border-b border-hair pb-4">
                    <span className="font-serif text-xl text-cream">Dear future me,</span>
                    <span className="rounded-full border border-gold/40 px-3 py-1 text-[10px] uppercase tracking-label text-gold">
                      Sealed
                    </span>
                  </div>
                  <div className="mt-6 space-y-3">
                    <div className="h-2 w-[88%] rounded bg-cream/10" />
                    <div className="h-2 w-[74%] rounded bg-cream/10" />
                    <div className="h-2 w-[92%] rounded bg-cream/10" />
                    <div className="h-2 w-[63%] rounded bg-cream/10" />
                    <div className="h-2 w-[80%] rounded bg-cream/10" />
                  </div>
                  <div className="mt-8 flex items-center justify-between border-t border-hair pt-4 text-xs text-cream-muted">
                    <span>Opening date</span>
                    <span className="font-serif text-base text-gold-light">January 1, 2030</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============ FEATURE — COUNTDOWN ============ */}
        <section id="features" className="border-t border-hair bg-ink-soft">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
            <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
              <Reveal>
                <SectionLabel>The countdown</SectionLabel>
                <h2 className="mt-6 font-serif text-4xl leading-[1.05] text-cream sm:text-6xl">
                  Every second brings you closer.
                </h2>
                <p className="mt-8 max-w-xl text-[15px] leading-8 text-cream-soft">
                  Some memories aren't meant to be opened immediately. Watch the time pass until the day your message becomes yours to rediscover.
                </p>
                <Link
                  to={user ? '/dashboard' : '/register'}
                  className="mt-10 inline-flex items-center gap-2 rounded-full border border-gold/50 px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-light transition-colors hover:bg-gold/10"
                >
                  {user ? 'View Your Capsules' : 'Start Your Countdown'}
                  <ArrowRight size={15} />
                </Link>
              </Reveal>
              <Reveal delay={0.12}>
                <IllustrativeCountdown />
              </Reveal>
            </div>

            {/* Features grid */}
            <div className="mt-24">
              <Reveal>
                <SectionLabel>What you can preserve</SectionLabel>
                <h3 className="mt-6 max-w-2xl font-serif text-3xl leading-tight text-cream sm:text-5xl">
                  More than just words.
                </h3>
              </Reveal>
              <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {FEATURES.map((f, i) => (
                  <Reveal key={f.title} delay={i * 0.05}>
                    <div className="group h-full rounded-2xl border border-hair bg-ink-card p-7 transition-colors hover:border-gold/30 hover:bg-ink-raised">
                      <f.icon size={20} className="text-gold" aria-hidden />
                      <h4 className="mt-5 font-serif text-xl text-cream">{f.title}</h4>
                      <p className="mt-2 text-[14px] leading-7 text-cream-soft">{f.body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============ PRIVACY ============ */}
        <section className="border-t border-hair">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <Reveal>
              <div className="relative flex aspect-square max-w-sm items-center justify-center rounded-2xl border border-hair bg-ink-card">
                <div
                  aria-hidden
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    background:
                      'radial-gradient(circle at center, rgba(184,154,106,0.16), transparent 60%)',
                  }}
                />
                <Lock size={48} className="relative text-gold" aria-hidden />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <SectionLabel>Privacy</SectionLabel>
              <h2 className="mt-6 font-serif text-4xl leading-[1.05] text-cream sm:text-6xl">
                Your memories belong to you.
              </h2>
              <ul className="mt-8 space-y-4 text-[15px] leading-8 text-cream-soft">
                <li className="flex gap-3"><span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />Capsules are private to their owners.</li>
                <li className="flex gap-3"><span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />Locked letters cannot be opened early through the application.</li>
                <li className="flex gap-3"><span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />Only authorized users can access their own capsules.</li>
                <li className="flex gap-3"><span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />The backend controls capsule opening dates.</li>
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ============ EMOTIONAL FULL-WIDTH ============ */}
        <section className="relative isolate overflow-hidden border-t border-hair">
          <div aria-hidden className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-ink-soft" />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 40%, rgba(184,154,106,0.20), transparent 60%)',
              }}
            />
          </div>
          <div className="mx-auto max-w-4xl px-5 py-32 text-center sm:px-8 sm:py-40">
            <Reveal>
              <h2 className="font-serif text-4xl leading-[1.05] text-cream sm:text-6xl lg:text-7xl">
                One day, you'll look back.
                <br />
                <span className="italic text-gold-light">And realize how far you've come.</span>
              </h2>
              <p className="mx-auto mt-10 max-w-xl text-[15px] leading-8 text-cream-soft">
                Give your future self something beautiful to remember.
              </p>
              <Link
                to={ctaPrimary}
                className="mt-11 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-gold-light"
              >
                Create Something to Remember
                <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ============ FAQ ============ */}
        <section id="faq" className="border-t border-hair">
          <div className="mx-auto max-w-4xl px-5 py-24 sm:px-8 sm:py-32">
            <Reveal>
              <SectionLabel>Questions</SectionLabel>
              <h2 className="mt-6 font-serif text-4xl leading-[1.05] text-cream sm:text-6xl">
                Answers, before you begin.
              </h2>
            </Reveal>
            <div className="mt-12">
              {FAQS.map((item, i) => (
                <AccordionItem
                  key={item.q}
                  q={item.q}
                  a={item.a}
                  open={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ============ FINAL CTA ============ */}
        <section className="relative isolate overflow-hidden border-t border-hair">
          <div aria-hidden className="absolute inset-0 -z-10">
            <div
              className="absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full opacity-50 blur-[120px]"
              style={{ background: 'rgba(184,154,106,0.35)' }}
            />
          </div>
          <div className="mx-auto max-w-4xl px-5 py-32 text-center sm:px-8 sm:py-40">
            <Reveal>
              <h2 className="font-serif text-4xl leading-[1.05] text-cream sm:text-6xl">
                Your future self is waiting.
              </h2>
              <p className="mx-auto mt-8 max-w-xl text-[15px] leading-8 text-cream-soft">
                Start today. Write something meaningful. Give tomorrow a reason to look back.
              </p>
              <Link
                to={ctaPrimary}
                className="mt-11 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-gold-light"
              >
                {ctaPrimaryLabel}
              </Link>
              <p className="mt-6 text-[11px] uppercase tracking-label text-cream-muted">
                Your journey through time starts here.
              </p>
            </Reveal>
          </div>
        </section>
      </main>
      <LandingFooter />
    </>
  )
}