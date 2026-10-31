'use client'
import { motion, MotionConfig, useScroll, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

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
const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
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

// ─── Sections ───────────────────────────────────────────────────────────────
function NavBar() {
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
        <div className="hidden items-center gap-1 rounded-full border border-line bg-surface/60 p-1 md:flex">
          {nav.map(n => {
            const id = n.toLowerCase()
            return (
              <a key={n} href={`#${id}`} className={`relative rounded-full px-4 py-1.5 text-sm transition ${active === id ? 'text-fg' : 'text-muted hover:text-fg'}`}>
                {active === id && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-white/[0.08]" />}
                <span className="relative">{n}</span>
              </a>
            )
          })}
        </div>
        <a href={RESUME} download className="btn-solid !py-2 hidden md:inline-flex">Resume ↓</a>
        <button className="md:hidden text-sm text-muted" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>
      {open && (
        <div className="container-x flex flex-col gap-4 pb-6 md:hidden">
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
        <div className="h-[540px] overflow-hidden rounded-[36px] bg-bg p-5">
          <div className="mx-auto mb-6 h-6 w-24 rounded-full bg-black" />
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Live on stores</p>
          <p className="mb-5 font-display text-xl font-semibold">My apps</p>
          <div className="space-y-3">
            {apps.map((a, i) => (
              <div key={a.name} className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3">
                <Monogram name={a.name} i={i} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{a.name}</p>
                  <p className="truncate text-[11px] text-muted">{a.stores.map(s => s[0]).join(' · ')}</p>
                </div>
              </div>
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

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 sm:pt-40">
      <div aria-hidden className="grid-fade pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/3 h-[520px] w-[820px] max-w-[160vw] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.25fr_1fr]">
        <motion.div {...reveal}>
          <span className="chip inline-flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent-2" /> Open to remote & contract work
          </span>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
            Muhammad Saad<br /><span className="gradient-text">builds mobile apps that ship.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            Senior React Native Developer with 5+ years taking iOS & Android apps from architecture to the App Store and Google Play:
            New Architecture, native Swift/Kotlin modules, Firebase real-time services and automated EAS/Fastlane releases.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="btn-solid">View shipped apps →</a>
            <a href={RESUME} download className="btn-ghost">Download resume</a>
          </div>
          <div className="mt-8 flex gap-5 text-sm text-muted">
            {links.slice(0, 2).map(l => <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" className="hover:text-fg">{l.label} ↗</a>)}
            <span>Karachi, PK · UTC+5</span>
          </div>
        </motion.div>
        <motion.div {...delay(0.2)} className="hidden sm:block"><Phone /></motion.div>
      </div>
      <motion.dl {...delay(0.3)} className="container-x relative mt-16">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
          {stats.map(s => (
            <div key={s.label} className="bg-bg p-6">
              <dd className="font-display text-3xl font-semibold">{s.value}</dd>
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

function Work() {
  return (
    <Section id="work" eyebrow="Selected work" title="Apps live in the stores" intro="Production apps I built, released and still support.">
      <div className="grid gap-4 md:grid-cols-2">
        {apps.map((a, i) => (
          <motion.article key={a.name} {...delay((i % 2) * 0.08)} className="card group flex flex-col">
            <div className={`relative h-28 bg-gradient-to-br ${tones[i]} opacity-20 transition group-hover:opacity-30`} />
            <div className="-mt-10 flex flex-1 flex-col p-6 pt-0">
              <Monogram name={a.name} i={i} size="h-16 w-16 text-xl ring-4 ring-bg" />
              <p className="mt-4 font-mono text-xs text-muted">{a.category}</p>
              <h3 className="mt-1 font-display text-2xl font-semibold">{a.name}</h3>
              <p className="mt-3 flex-1 text-sm text-muted">{a.desc}</p>
              <div className="mt-5 flex flex-wrap gap-2">{a.tags.map(t => <span key={t} className="chip">{t}</span>)}</div>
              <div className="mt-5 flex flex-wrap gap-2">
                {a.stores.map(([label, url]) => <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-4 !py-1.5 !text-xs">{label} ↗</a>)}
              </div>
            </div>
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
            <span className="font-display text-4xl font-semibold text-white/10">0{i + 1}</span>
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
      <motion.div {...reveal} className="card grid gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
        <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-[600px] max-w-[150vw] rounded-full bg-accent/15 blur-[100px]" />
        <div className="relative">
          <p className="eyebrow">Contact</p>
          <h2 className="h2">Have an app to ship?<br /><span className="gradient-text">Let's talk.</span></h2>
          <p className="mt-4 max-w-md text-muted">Available for remote roles, contracts and consulting. Based in Karachi, working across time zones.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${EMAIL}`} className="btn-solid">Email me →</a>
            <button onClick={copy} className="btn-ghost">{copied ? 'Copied ✓' : 'Copy email'}</button>
          </div>
        </div>
        <ul className="relative divide-y divide-line self-center">
          {rows.map(([k, v, href]) => (
            <li key={k}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-4">
                <span className="text-sm text-muted">{k}</span>
                <span className="truncate text-right text-sm transition group-hover:text-accent">{v} ↗</span>
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="container-x flex flex-col items-center justify-between gap-4 border-t border-line py-8 text-sm text-muted sm:flex-row">
      <p>© {new Date().getFullYear()} Muhammad Saad · Senior React Native Developer</p>
      <div className="flex gap-5">{links.map(l => <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" className="hover:text-fg">{l.label}</a>)}</div>
    </footer>
  )
}

export default function Home() {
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
      <NavBar />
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
