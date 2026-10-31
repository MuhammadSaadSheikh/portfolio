'use client'
import { motion, MotionConfig, AnimatePresence, useScroll, useSpring, useTransform, useMotionValue, useInView, animate } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

// ─── Data (source: Muhammad_Saad_Resume.pdf) ────────────────────────────────
const RESUME = '/Muhammad_Saad_Resume.pdf'
const EMAIL = 'msaad9124@gmail.com'
const links = [
  { label: 'GitHub', url: 'https://github.com/MuhammadSaadSheikh' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/muhammad-saad-06b7a71ab' },
  { label: 'Email', url: `mailto:${EMAIL}` },
]
const nav = ['About', 'Experience', 'Work', 'Process', 'Skills', 'Contact']

const stats = [
  { value: '5+', label: 'Years in production' },
  { value: '4', label: 'Apps live on stores' },
  { value: 'iOS + Android', label: 'Shipped end to end' },
  { value: '2', label: 'Developers mentored' },
]

const experience = [
  {
    role: 'Senior React Native Developer', company: 'Inoviotech Pvt. Ltd.', place: 'Karachi, Pakistan', period: 'Nov 2022 – Present',
    points: [
      'Owned end-to-end delivery of CoreselfMap (App Store + Google Play) and Catch Me (Google Play), from technical design through QA, store submission and post-launch support.',
      'Built on the New Architecture (Fabric, TurboModules) with Hermes, and authored native modules in Swift and Kotlin.',
      'Architected Firebase real-time features: Auth, Firestore, Realtime Database and Cloud Messaging.',
      'Automated releases with EAS Build and Fastlane; shipped OTA fixes via EAS Update without waiting on store review.',
      'Improved performance by profiling renders, memoizing Redux Toolkit selectors, adopting FlashList and moving server state to TanStack Query.',
      'Implemented in-app purchases, deep and universal links, and Reanimated interactions; mentored 2 junior developers while sustaining bi-weekly releases.',
    ],
  },
  {
    role: 'React Native Developer', company: 'Tamkeen International', place: 'Riyadh, Saudi Arabia', period: 'Dec 2021 – Oct 2022',
    points: [
      'Built and maintained customer-facing apps for the Saudi market with consistent behaviour across iOS and Android.',
      'Implemented full RTL support for Arabic (mirrored layouts, navigation and icons) alongside English from one codebase.',
      'Integrated REST APIs with Axios and Redux Toolkit, fixed production defects, and delivered responsive, accessible UI.',
    ],
  },
  {
    role: 'Junior React Native Developer', company: 'Objectual Systems Limited', place: 'Karachi, Pakistan', period: 'Feb 2021 – Nov 2021',
    points: [
      'Implemented screens, navigation, business logic and REST integrations in Git-based Agile workflows.',
      'Supported testing, debugging and optimization to improve reliability and runtime performance.',
    ],
  },
]

const apps = [
  {
    name: 'CoreselfMap', category: 'Wellness & Self-Improvement',
    desc: 'Owned mobile architecture, Firebase auth and real-time services, push notifications, performance and release management on both platforms.',
    tags: ['React Native', 'Firebase', 'FCM', 'EAS'],
    stores: [['App Store', 'https://apps.apple.com/gb/app/coreselfmap-app/id6746154487'], ['Google Play', 'https://play.google.com/store/apps/details?id=com.coreselfmap']],
  },
  {
    name: 'Catch Me', category: 'Social Connectivity',
    desc: 'Built cross-platform features with Redux Toolkit and Firebase; led Android release delivery and production support.',
    tags: ['Redux Toolkit', 'Firebase', 'Android'],
    stores: [['Google Play', 'https://play.google.com/store/apps/details?id=com.catchmeapp']],
  },
  {
    name: 'Tamkeen Stores', category: 'E-commerce',
    desc: 'Responsive interfaces and REST/Axios integrations across browsing and checkout, plus ongoing production maintenance.',
    tags: ['REST', 'Axios', 'RTL'],
    stores: [['App Store', 'https://apps.apple.com/gb/app/tamkeen-stores/id1546482321']],
  },
  {
    name: 'Peregrine', category: 'Photo & Video',
    desc: 'React Native feature development and iOS release support, including testing, debugging and maintenance.',
    tags: ['iOS', 'React Native'],
    stores: [['App Store', 'https://apps.apple.com/gb/app/peregrine/id6475718241']],
  },
]

const skills = {
  'Mobile & Core': ['React Native (CLI & Expo)', 'TypeScript', 'JavaScript ES6+', 'New Architecture', 'Hermes', 'Swift / Kotlin modules', 'Expo Router'],
  'State & Data': ['Redux Toolkit', 'TanStack Query', 'Context API', 'REST', 'Axios'],
  'Firebase': ['Auth', 'Firestore', 'Realtime Database', 'Cloud Messaging'],
  'UI & Motion': ['React Navigation', 'Reanimated', 'FlashList', 'RN Paper', 'Styled Components', 'Accessibility'],
  'Performance': ['Render profiling', 'Memoization', 'List virtualization', 'Startup & bundle'],
  'Release': ['EAS Build', 'EAS Update (OTA)', 'Fastlane', 'App Store Connect', 'Play Console'],
  'Commerce': ['In-App Purchases', 'Deep Linking', 'Universal Links'],
  'Testing & Tools': ['RN Testing Library', 'Git / GitHub', 'Code Review', 'Figma'],
}

const steps = [
  ['Architect', 'Feature-based structure, typed APIs and a state plan before the first screen.'],
  ['Build', 'Native-feeling UI with Reanimated, FlashList and platform modules where needed.'],
  ['Optimize', 'Profile renders, trim startup and bundle, fix jank before users notice it.'],
  ['Ship & support', 'EAS / Fastlane pipelines, OTA hotfixes, store review and post-launch care.'],
]
const tech = ['React Native', 'TypeScript', 'Expo', 'Fabric', 'TurboModules', 'Hermes', 'Swift', 'Kotlin', 'Redux Toolkit', 'TanStack Query', 'Firebase', 'Reanimated', 'FlashList', 'EAS', 'Fastlane']
const tones = ['from-violet-500 to-indigo-500', 'from-cyan-400 to-teal-500', 'from-amber-400 to-orange-500', 'from-emerald-400 to-sky-500']

// ─── Primitives ─────────────────────────────────────────────────────────────
const ease = [0.22, 1, 0.36, 1]
const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease },
}
const delay = (d) => ({ ...reveal, transition: { ...reveal.transition, delay: d } })

// Sticky heading on the left, content on the right at lg+ to use the full width
function Section({ id, eyebrow, title, intro, children }) {
  return (
    <section id={id} className="container-x py-20 sm:py-28 lg:grid lg:grid-cols-[minmax(0,300px)_1fr] lg:gap-16">
      <motion.div {...reveal} className="mb-10 lg:sticky lg:top-28 lg:mb-0 lg:self-start">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="h2">{title}</h2>
        {intro && <p className="mt-4 text-muted">{intro}</p>}
      </motion.div>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

const Monogram = ({ name, i, size = 'h-10 w-10 text-sm' }) => (
  <span className={`grid shrink-0 place-items-center rounded-xl bg-gradient-to-br ${tones[i % 4]} ${size} font-display font-bold text-white`}>
    {name.split(' ').map(w => w[0]).join('').slice(0, 2)}
  </span>
)

// Pulls its child toward the cursor
function Magnetic({ children }) {
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  const move = e => {
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.3)
    y.set((e.clientY - r.top - r.height / 2) * 0.3)
  }
  return (
    <motion.span style={{ x, y }} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0) }} className="inline-flex">
      {children}
    </motion.span>
  )
}

function CountUp({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const n = parseInt(value, 10)
  const [shown, setShown] = useState(Number.isNaN(n) ? value : '0' + value.replace(/^\d+/, ''))
  useEffect(() => {
    if (!inView || Number.isNaN(n)) return
    const c = animate(0, n, { duration: 1.4, ease, onUpdate: v => setShown(Math.round(v) + value.replace(/^\d+/, '')) })
    return () => c.stop()
  }, [inView, n, value])
  return <span ref={ref}>{shown}</span>
}

function useClock() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const fmt = () => setTime(new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Karachi', hour: 'numeric', minute: '2-digit' }).format(new Date()))
    fmt()
    const id = setInterval(fmt, 30000)
    return () => clearInterval(id)
  }, [])
  return time
}

function useTheme() {
  const [theme, setTheme] = useState('dark')
  useEffect(() => setTheme(document.documentElement.dataset.theme || 'dark'), [])
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('theme', next) } catch {}
    setTheme(next)
  }
  return [theme, toggle]
}

// ─── Command menu (⌘K) ──────────────────────────────────────────────────────
function CommandMenu({ open, setOpen, toggleTheme }) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const go = id => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  const items = [
    ...nav.map(n => ({ group: 'Navigate', label: n, run: go(n.toLowerCase()) })),
    { group: 'Actions', label: 'Copy email', run: () => navigator.clipboard?.writeText(EMAIL) },
    { group: 'Actions', label: 'Download resume', run: () => { const a = document.createElement('a'); a.href = RESUME; a.download = ''; a.click() } },
    { group: 'Actions', label: 'Toggle theme', run: toggleTheme },
    ...links.slice(0, 2).map(l => ({ group: 'Links', label: `Open ${l.label}`, run: () => window.open(l.url, '_blank', 'noopener') })),
  ]
  const list = items.filter(i => i.label.toLowerCase().includes(q.toLowerCase()))

  useEffect(() => {
    const onKey = e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen(o => !o) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setOpen])
  useEffect(() => { setSel(0) }, [q])
  useEffect(() => { if (!open) setQ('') }, [open])

  const run = item => { setOpen(false); item?.run() }
  const onKeyDown = e => {
    if (e.key === 'Escape') setOpen(false)
    else if (e.key === 'ArrowDown') { e.preventDefault(); setSel(s => Math.min(s + 1, list.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel(s => Math.max(s - 1, 0)) }
    else if (e.key === 'Enter') run(list[sel])
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}
          className="fixed inset-0 z-[70] flex items-start justify-center bg-black/50 px-4 pt-[18vh] backdrop-blur-sm">
          <motion.div role="dialog" aria-modal="true" aria-label="Command menu" onClick={e => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.96, y: -8 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18 }} className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl">
            <input autoFocus value={q} onChange={e => setQ(e.target.value)} onKeyDown={onKeyDown} placeholder="Type a command or search…"
              className="w-full border-b border-line bg-transparent px-5 py-4 text-sm outline-none placeholder:text-muted" />
            <ul className="max-h-80 overflow-y-auto p-2">
              {list.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No results</li>}
              {list.map((item, i) => (
                <li key={item.label}>
                  {(i === 0 || list[i - 1].group !== item.group) && <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-widest text-muted">{item.group}</p>}
                  <button onMouseEnter={() => setSel(i)} onClick={() => run(item)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm ${sel === i ? 'bg-fg/[0.07]' : ''}`}>
                    {item.label}{sel === i && <span className="kbd">↵</span>}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ─── Sections ───────────────────────────────────────────────────────────────
function NavBar({ openMenu, theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      es => es.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    for (const n of ['top', ...nav]) { const el = document.getElementById(n.toLowerCase()); el && io.observe(el) }
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled || open ? 'border-b border-line bg-bg/80 backdrop-blur-xl' : ''}`}>
      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-accent to-accent-2" />
      <nav className="container-x flex h-16 items-center justify-between">
        <a href="#top" className="font-display text-lg font-semibold">ms<span className="text-accent">.</span></a>
        <div className="hidden items-center gap-1 rounded-full border border-line bg-surface/60 p-1 lg:flex">
          {nav.map(n => {
            const id = n.toLowerCase()
            return (
              <a key={n} href={`#${id}`} className={`relative rounded-full px-4 py-1.5 text-sm transition ${active === id ? 'text-fg' : 'text-muted hover:text-fg'}`}>
                {active === id && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-fg/[0.08]" />}
                <span className="relative">{n}</span>
              </a>
            )
          })}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={openMenu} aria-label="Open command menu" className="btn-ghost !gap-3 !px-3 !py-1.5 text-muted">
            <span className="hidden sm:inline">Search</span><span className="kbd">⌘K</span>
          </button>
          <button onClick={toggleTheme} aria-label="Toggle theme" className="btn-ghost !p-2 text-muted">
            <span className="block h-4 w-4 text-center leading-4">{theme === 'dark' ? '☀' : '☾'}</span>
          </button>
          <a href={RESUME} download className="btn-solid !py-2 hidden lg:inline-flex">Resume ↓</a>
          <button className="lg:hidden text-sm text-muted pl-2" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(!open)}>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </nav>
      {open && (
        <div className="container-x flex flex-col gap-4 pb-6 lg:hidden">
          {nav.map(n => <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)} className="text-muted">{n}</a>)}
          <a href={RESUME} download className="btn-solid w-fit">Resume ↓</a>
        </div>
      )}
    </header>
  )
}

function Phone() {
  return (
    <div className="relative mx-auto w-[270px]">
      <div className="rounded-[44px] border border-white/10 bg-[#14161f] p-2.5 shadow-[0_40px_120px_-20px_rgb(var(--accent)/0.45)]">
        <div className="h-[540px] overflow-hidden rounded-[36px] bg-[#090a0f] p-5 text-[#eceef5]">
          <div className="mx-auto mb-6 h-6 w-24 rounded-full bg-black" />
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#949baf]">Live on stores</p>
          <p className="mb-5 font-display text-xl font-semibold">My apps</p>
          <div className="space-y-3">
            {apps.map((a, i) => (
              <motion.div key={a.name} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.12, ease }}
                className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#11131b] p-3">
                <Monogram name={a.name} i={i} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{a.name}</p>
                  <p className="truncate text-[11px] text-[#949baf]">{a.stores.map(s => s[0]).join(' · ')}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="card absolute -left-16 top-2 w-52 !bg-surface/90 p-3 text-xs shadow-xl">
        <p className="font-mono text-[10px] text-accent-2">EAS UPDATE · OTA</p>
        <p className="mt-1">Hotfix published to production</p>
      </motion.div>
      <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="card absolute -right-14 -bottom-4 w-44 !bg-surface/90 p-3 text-xs shadow-xl">
        <p className="font-mono text-[10px] text-accent">PERF</p>
        <p className="mt-1">FlashList · memoized selectors</p>
      </motion.div>
    </div>
  )
}

// Word-by-word blur-in
const Words = ({ text, className = '', start = 0 }) => text.split(' ').map((w, i) => (
  <motion.span key={i} className={`inline-block ${className}`}
    initial={{ opacity: 0, y: '0.35em', filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
    transition={{ duration: 0.8, delay: start + i * 0.07, ease }}>
    {w}&nbsp;
  </motion.span>
))

function Hero() {
  const time = useClock()
  const { scrollY } = useScroll()
  const phoneY = useTransform(scrollY, [0, 600], [0, -80])
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 sm:pt-40">
      <div aria-hidden className="grid-fade pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/3 h-[520px] w-[820px] max-w-[160vw] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.span {...reveal} className="chip inline-flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent-2" /> Open to remote & contract work
          </motion.span>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
            <Words text="Muhammad Saad" /><br />
            <Words text="builds mobile apps that ship." className="gradient-text pb-1" start={0.15} />
          </h1>
          <motion.p {...delay(0.6)} className="mt-6 max-w-xl text-lg text-muted">
            Senior React Native Developer with 5+ years taking iOS & Android apps from architecture to the App Store and Google Play:
            New Architecture, native Swift/Kotlin modules, Firebase real-time services and automated EAS/Fastlane releases.
          </motion.p>
          <motion.div {...delay(0.75)} className="mt-8 flex flex-wrap gap-3">
            <Magnetic><a href="#work" className="btn-solid">View shipped apps →</a></Magnetic>
            <Magnetic><a href={RESUME} download className="btn-ghost">Download resume</a></Magnetic>
          </motion.div>
          <motion.div {...delay(0.9)} className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            {links.slice(0, 2).map(l => <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" className="hover:text-fg">{l.label} ↗</a>)}
            <span>Karachi{time && ` · ${time}`}</span>
          </motion.div>
        </div>
        <motion.div style={{ y: phoneY }} className="hidden sm:block">
          <motion.div initial={{ opacity: 0, y: 40, rotate: 4 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 1, delay: 0.3, ease }}>
            <Phone />
          </motion.div>
        </motion.div>
      </div>
      <motion.dl {...delay(0.3)} className="container-x relative mt-16">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
          {stats.map(s => (
            <div key={s.label} className="bg-bg p-6">
              <dd className="font-display text-3xl font-semibold"><CountUp value={s.value} /></dd>
              <dt className="mt-1 text-sm text-muted">{s.label}</dt>
            </div>
          ))}
        </div>
      </motion.dl>
    </section>
  )
}

function Marquee() {
  return (
    <div className="overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <div className="marquee flex w-max gap-10">
        {[...tech, ...tech].map((t, i) => <span key={i} className="whitespace-nowrap font-display text-lg text-muted/70">{t} <span className="ml-10 text-accent">✦</span></span>)}
      </div>
    </div>
  )
}

function About() {
  const pillars = [
    ['Architecture', 'New Architecture, Hermes and native modules where JavaScript runs out.'],
    ['Performance', 'Render profiling, memoized selectors, FlashList and TanStack Query.'],
    ['Delivery', 'EAS Build, OTA updates, Fastlane and store submission, end to end.'],
  ]
  return (
    <Section id="about" eyebrow="About" title="Product-minded, release-focused.">
      <div className="grid gap-4 md:grid-cols-3">
        <motion.div {...reveal} className="card p-7 md:col-span-2">
          <p className="text-lg leading-relaxed">
            I own mobile apps end to end: <span className="text-muted">technical design, native modules, real-time Firebase features, performance work and the full release pipeline.</span> Four apps are live across iOS and Android, and I've mentored two developers while keeping bi-weekly releases on schedule.
          </p>
        </motion.div>
        <motion.div {...delay(0.08)} className="card flex flex-col justify-between p-7">
          <p className="eyebrow !mb-0">Now</p>
          <div className="mt-6">
            <p className="font-display text-lg font-semibold">Inoviotech</p>
            <p className="text-sm text-muted">Senior RN Developer, shipping CoreselfMap & Catch Me</p>
          </div>
        </motion.div>
        {pillars.map(([t, d], i) => (
          <motion.div key={t} {...delay(i * 0.08)} className="card p-7">
            <p className="font-mono text-xs text-accent">0{i + 1}</p>
            <h3 className="mt-3 font-display text-lg font-semibold">{t}</h3>
            <p className="mt-2 text-sm text-muted">{d}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

function Experience() {
  return (
    <Section id="experience" eyebrow="Resume" title="Experience" intro="Five years across product companies in Pakistan and Saudi Arabia.">
      <ol className="relative space-y-6 border-l border-line pl-6 sm:pl-8">
        {experience.map((job, i) => (
          <motion.li key={job.company} {...reveal} className="relative">
            <span className={`absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 sm:-left-[39px] ${i === 0 ? 'border-accent-2 bg-accent-2 shadow-[0_0_12px_rgb(var(--accent-2))]' : 'border-accent bg-bg'}`} />
            <div className="card p-6 sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-display text-xl font-semibold">{job.role}</h3>
                <span className="font-mono text-xs text-muted">{job.period}</span>
              </div>
              <p className="text-sm text-accent">{job.company} <span className="text-muted">· {job.place}</span></p>
              <ul className="mt-4 grid gap-2 text-sm text-muted xl:grid-cols-2 xl:gap-x-8">
                {job.points.map(p => <li key={p} className="flex gap-3"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />{p}</li>)}
              </ul>
            </div>
          </motion.li>
        ))}
      </ol>
      <motion.div {...reveal} className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="card p-6">
          <p className="eyebrow !mb-2">Education</p>
          <p className="font-medium">BSc, Space Science & Technology</p>
          <p className="text-sm text-muted">University of Karachi · 2019 – 2022</p>
        </div>
        <div className="card p-6">
          <p className="eyebrow !mb-2">Certification</p>
          <p className="font-medium">Professional Diploma, Web & Mobile App Development</p>
          <p className="text-sm text-muted">Saylani Mass IT Training · 2020 – 2022</p>
        </div>
      </motion.div>
    </Section>
  )
}

const StoreLinks = ({ stores }) => (
  <div className="flex flex-wrap gap-2">
    {stores.map(([label, url]) => <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-4 !py-1.5 !text-xs">{label} ↗</a>)}
  </div>
)

function Work() {
  const [lead, ...rest] = apps
  return (
    <Section id="work" eyebrow="Selected work" title="Apps live in the stores" intro="Production apps I built, released and still support.">
      <motion.article {...reveal} className="card group mb-4 grid overflow-hidden md:grid-cols-[1fr_0.8fr]">
        <div className="flex flex-col p-7 sm:p-9">
          <div className="flex items-center gap-3">
            <Monogram name={lead.name} i={0} size="h-12 w-12 text-lg" />
            <span className="chip !text-accent-2">Featured · Lead developer</span>
          </div>
          <p className="mt-6 font-mono text-xs text-muted">{lead.category}</p>
          <h3 className="mt-1 font-display text-3xl font-semibold sm:text-4xl">{lead.name}</h3>
          <p className="mt-4 text-muted">{lead.desc}</p>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-6 text-sm">
            <div><dt className="text-muted">Role</dt><dd className="mt-1">Architecture → release</dd></div>
            <div><dt className="text-muted">Platforms</dt><dd className="mt-1">iOS + Android</dd></div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">{lead.tags.map(t => <span key={t} className="chip">{t}</span>)}</div>
          <div className="mt-6"><StoreLinks stores={lead.stores} /></div>
        </div>
        <div className={`relative hidden min-h-[320px] items-end justify-center overflow-hidden bg-gradient-to-br ${tones[0]} md:flex`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_60%)]" />
          <div className="relative w-52 translate-y-10 rounded-t-[32px] border border-white/20 bg-black/40 p-4 backdrop-blur transition-transform duration-500 group-hover:translate-y-4">
            <div className="mx-auto mb-5 h-4 w-16 rounded-full bg-black/60" />
            {['Daily check-in', 'Your map', 'Reminders'].map((t, i) => (
              <div key={t} className="mb-2.5 rounded-xl bg-white/10 p-3 text-xs text-white">
                <div className="mb-2 h-1.5 rounded-full bg-white/20"><div className="h-full rounded-full bg-white/70" style={{ width: `${80 - i * 20}%` }} /></div>
                {t}
              </div>
            ))}
          </div>
        </div>
      </motion.article>
      <div className="grid gap-4 md:grid-cols-3">
        {rest.map((a, i) => (
          <motion.article key={a.name} {...delay(i * 0.08)} className="card flex flex-col p-6">
            <Monogram name={a.name} i={i + 1} size="h-12 w-12 text-lg" />
            <p className="mt-5 font-mono text-xs text-muted">{a.category}</p>
            <h3 className="mt-1 font-display text-xl font-semibold">{a.name}</h3>
            <p className="mt-3 flex-1 text-sm text-muted">{a.desc}</p>
            <div className="mt-5 flex flex-wrap gap-2">{a.tags.map(t => <span key={t} className="chip">{t}</span>)}</div>
            <div className="mt-5"><StoreLinks stores={a.stores} /></div>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}

function Process() {
  return (
    <Section id="process" eyebrow="Process" title="How I work">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {steps.map(([t, d], i) => (
          <motion.div key={t} {...delay(i * 0.06)} className="card p-6">
            <span className="font-display text-4xl font-semibold text-fg/10">0{i + 1}</span>
            <h3 className="mt-4 font-display text-lg font-semibold">{t}</h3>
            <p className="mt-2 text-sm text-muted">{d}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills" eyebrow="Toolkit" title="Skills" intro="Grouped the way I use them on real projects.">
      <div className="grid gap-4 sm:grid-cols-2">
        {Object.entries(skills).map(([group, items], i) => (
          <motion.div key={group} {...delay((i % 2) * 0.06)} className="card p-6">
            <h3 className="mb-4 text-sm font-medium">{group}</h3>
            <div className="flex flex-wrap gap-2">{items.map(s => <span key={s} className="chip">{s}</span>)}</div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = () => navigator.clipboard?.writeText(EMAIL).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000) })
  const rows = [['Email', EMAIL, `mailto:${EMAIL}`], ['Phone / WhatsApp', '+92 311 1289591', 'https://wa.me/923111289591'], ...links.slice(0, 2).map(l => [l.label, l.url.replace(/^https:\/\/(www\.)?/, ''), l.url])]
  return (
    <section id="contact" className="container-x py-20 sm:py-28">
      <motion.div {...reveal} className="card grid grid-cols-1 gap-10 p-6 sm:p-12 lg:grid-cols-2 lg:p-16">
        <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-[600px] max-w-[150vw] rounded-full bg-accent/15 blur-[100px]" />
        <div className="relative">
          <p className="eyebrow">Contact</p>
          <h2 className="h2">Have an app to ship?<br /><span className="gradient-text">Let's talk.</span></h2>
          <p className="mt-4 max-w-md text-muted">Available for remote roles, contracts and consulting. Based in Karachi, working across time zones.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic><a href={`mailto:${EMAIL}`} className="btn-solid">Email me →</a></Magnetic>
            <button onClick={copy} className="btn-ghost">{copied ? 'Copied ✓' : 'Copy email'}</button>
          </div>
        </div>
        <ul className="relative min-w-0 divide-y divide-line self-center">
          {rows.map(([k, v, href]) => (
            <li key={k}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <span className="text-sm text-muted">{k}</span>
                <span className="truncate text-sm transition sm:text-right group-hover:translate-x-[-4px] group-hover:text-accent">{v} ↗</span>
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}

function Footer() {
  const time = useClock()
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="container-x flex flex-col items-center justify-between gap-4 py-8 text-sm text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} Muhammad Saad{time && ` · ${time} in Karachi`}</p>
        <div className="flex gap-5">
          {links.map(l => <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" className="hover:text-fg">{l.label}</a>)}
          <a href="#top" className="hover:text-fg">Top ↑</a>
        </div>
      </div>
      <motion.p aria-hidden initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease }}
        className="outline-text select-none whitespace-nowrap pb-4 text-center font-display text-[12.5vw] font-bold leading-[0.8] tracking-tighter">
        Muhammad Saad
      </motion.p>
    </footer>
  )
}

export default function Home() {
  const [menu, setMenu] = useState(false)
  const [theme, toggleTheme] = useTheme()

  // feeds the .card cursor spotlight in globals.css
  useEffect(() => {
    const move = e => {
      const c = e.target.closest?.('.card')
      if (!c) return
      const r = c.getBoundingClientRect()
      c.style.setProperty('--x', `${e.clientX - r.left}px`)
      c.style.setProperty('--y', `${e.clientY - r.top}px`)
    }
    document.addEventListener('pointermove', move)
    return () => document.removeEventListener('pointermove', move)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <NavBar openMenu={() => setMenu(true)} theme={theme} toggleTheme={toggleTheme} />
      <CommandMenu open={menu} setOpen={setMenu} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Work />
        <Process />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
