'use client'
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { useRef, useState, useEffect } from "react"

// ─── Animation helpers ───────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }
})

const stagger = {
  animate: { transition: { staggerChildren: 0.07 } }
}

function RevealSection({ children, delay = 0 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 35 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

// ─── Data ────────────────────────────────────────────────────────────────────
const skillGroups = [
  {
    category: "Core Languages",
    icon: "⬡",
    // skills: ["JavaScript (ES2022+)", "TypeScript", "JSX / TSX", "Python (scripting)"]
    skills: ["JavaScript (ES2022+)", "TypeScript", "JSX / TSX"]
  },
  {
    category: "React Native & Expo",
    icon: "📱",
    skills: ["React Native CLI", "Expo (managed & bare)", "Expo Router", "Hermes Engine", "New Architecture (JSI/Fabric)", "Reanimated 3", "Gesture Handler"]
  },
  {
    category: "State Management",
    icon: "⚡",
    // skills: ["Redux Toolkit", "Zustand", "MobX", "React Query / TanStack", "Context API", "Jotai"]
    skills: ["Redux Toolkit", "React Query / TanStack", "Context API"]
  },
  {
    category: "Navigation",
    icon: "🧭",
    skills: ["React Navigation 6+", "Expo Router (file-based)", "Deep Linking", "Universal Links"]
  },
  {
    category: "UI & Styling",
    icon: "🎨",
    skills: ["NativeWind", "Styled Components", "React Native Paper", "Shopify Restyle", "NativeBase", "Skia (RN Skia)"]
  },
  {
    category: "APIs & Networking",
    icon: "🌐",
    // skills: ["RESTful APIs", "GraphQL / Apollo", "WebSockets", "Axios", "React Query", "gRPC"]
    skills: ["RESTful APIs", "GraphQL / Apollo", "WebSockets", "Axios", "React Query"]
  },
  {
    category: "Backend & Services",
    icon: "☁️",
    // skills: ["Firebase (Auth, Firestore, FCM)", "Supabase", "AWS Amplify", "Node.js / Express", "Stripe SDK", "Google Maps SDK"]
    skills: ["Firebase (Auth, Firestore, FCM)", "Stripe SDK", "Google Maps SDK"]
  },
  {
    category: "Testing",
    icon: "🧪",
    // skills: ["Jest", "React Native Testing Library", "Detox (E2E)", "Maestro", "MSW (mocking)"]
    skills: ["Jest", "React Native Testing Library"]
  },
  {
    category: "DevOps & Release",
    icon: "🚀",
    skills: ["Fastlane", "GitHub Actions", "App Store Connect", "Google Play Console", "CodePush (OTA)", "EAS Build & Submit"]
  },
  {
    category: "Tools & Workflow",
    icon: "🛠",
    skills: ["Git / GitHub", "Figma", "Flipper", "Reactotron", "Sentry", "Amplitude", "Jira / Linear"]
  }
]

const projects = [
  {
    name: "CoreSelf App",
    tagline: "Mental Wellness Platform",
    description: "A comprehensive mental health companion enabling users to track emotional patterns, journal thoughts, and access guided mindfulness sessions. Built with a compassionate UX-first approach handling sensitive user data with end-to-end encryption.",
    tech: ["React Native", "TypeScript", "Firebase", "Redux Toolkit", "Reanimated 3"],
    highlights: ["E2E encrypted journaling", "Push notification reminders", "Offline-first architecture", "Custom animated charts"],
    platforms: [
      { label: "App Store", url: "https://apps.apple.com/us/app/coreselfmap-app/id6746154487" },
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.coreselfmap" }
    ],
    color: "#7c3aed"
  },
  {
    name: "Catch Me App",
    tagline: "Location-Based Social Network",
    description: "Real-time social discovery platform that connects people based on proximity and shared interests. Features live location sharing, geo-fenced events, and instant messaging — built to scale with WebSocket-powered real-time updates.",
    tech: ["React Native", "WebSockets", "Google Maps SDK", "Firebase Realtime DB", "Geolocation"],
    highlights: ["Real-time location sharing", "Geo-fenced events", "Instant messaging", "Background location tracking"],
    platforms: [
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.catchmeapp&pcampaignid=web_share" }
    ],
    color: "#0891b2"
  },
  {
    name: "Peregrine App",
    tagline: "iOS Premium Experience",
    description: "A polished iOS-first application delivering a premium user experience with fluid native animations, haptic feedback integration, and deep iOS system integrations. Architected for maintainability and rapid feature iteration.",
    tech: ["React Native", "TypeScript", "iOS Native Modules", "Reanimated", "Haptics API"],
    highlights: ["Native iOS integrations", "Custom gesture system", "Haptic feedback UX", "Dark/Light adaptive UI"],
    platforms: [
      { label: "App Store", url: "https://apps.apple.com/gb/app/peregrine/id6475718241" }
    ],
    color: "#059669"
  }
]

const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "3+", label: "Live Apps" },
  { value: "iOS & Android", label: "Platforms" },
  { value: "100%", label: "Remote Ready" }
]

// ─── Components ──────────────────────────────────────────────────────────────
function NavBar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'background 0.3s ease, backdrop-filter 0.3s ease, border-color 0.3s ease',
        background: scrolled ? 'rgba(5,10,20,0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span className="font-display" style={{ fontSize: 15, fontWeight: 700, letterSpacing: '0.05em', color: 'var(--accent-cyan)' }}>
          MS/
        </span>
        <div style={{ display: 'flex', gap: 36, alignItems: 'center' }}>
          {['About', 'Skills', 'Projects', 'Contact'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">{item}</a>
          ))}
          <a href="/Muhammad_Saad_Resume.pdf" className="btn-primary" style={{ padding: '8px 18px', fontSize: 12 }}>
            Resume ↗
          </a>
        </div>
      </div>
    </motion.nav>
  )
}

function HeroSection() {
  return (
    <section className="grid-bg" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: 80, position: 'relative', overflow: 'hidden' }}>
      {/* Ambient glows */}
      <div className="glow-orb" style={{ width: 700, height: 700, background: 'radial-gradient(circle, rgba(0,180,216,0.07) 0%, transparent 65%)', top: -200, right: -100 }} />
      <div className="glow-orb" style={{ width: 400, height: 400, background: 'radial-gradient(circle, rgba(124,58,237,0.05) 0%, transparent 70%)', bottom: '5%', left: -80 }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 32px', width: '100%', position: 'relative', zIndex: 1 }}>
        <motion.div {...fadeUp(0.1)}>
          <div className="status-badge" style={{ marginBottom: 32 }}>
            <div className="status-dot" />
            Available for remote work & freelance projects
          </div>
        </motion.div>

        <motion.div {...fadeUp(0.2)}>
          <h1 className="font-display" style={{ fontSize: 'clamp(52px, 8vw, 96px)', fontWeight: 800, lineHeight: 1.0, letterSpacing: '-0.02em', marginBottom: 8 }}>
            Muhammad
          </h1>
        </motion.div>
        <motion.div {...fadeUp(0.28)}>
          <h1 className="font-display gradient-text" style={{ fontSize: 'clamp(52px, 8vw, 96px)', fontWeight: 800, lineHeight: 1.0, letterSpacing: '-0.02em', marginBottom: 32 }}>
            Saad.
          </h1>
        </motion.div>

        <motion.p {...fadeUp(0.38)} style={{ fontSize: 'clamp(16px, 2vw, 20px)', color: 'var(--text-muted)', maxWidth: 560, lineHeight: 1.65, marginBottom: 40 }}>
          Senior React Native Engineer with <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>5+ years</span> building cross-platform iOS & Android apps — specialized in TypeScript, Redux, Firebase, and shipping production-grade mobile experiences.
        </motion.p>

        <motion.div {...fadeUp(0.46)} style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center', marginBottom: 64 }}>
          <a href="#projects" className="btn-primary">View My Apps →</a>
          <a href="#contact" className="btn-outline">Let's Talk</a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, maxWidth: 640 }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="stat-card"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.7 + i * 0.08 }}
            >
              <div className="font-display" style={{ fontSize: 22, fontWeight: 800, color: 'var(--accent-cyan)', lineHeight: 1.1 }}>{stat.value}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4, fontWeight: 500, letterSpacing: '0.03em' }}>{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          style={{ position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)' }}
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            style={{ fontSize: 20, color: 'var(--text-muted)', opacity: 0.5 }}
          >
            ↓
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section id="about" style={{ padding: '100px 32px', maxWidth: 1100, margin: '0 auto' }}>
      <RevealSection>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }}>
          <div>
            <div className="section-label" style={{ marginBottom: 16 }}>About Me</div>
            <h2 className="font-display" style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.02em', marginBottom: 24 }}>
              Crafting mobile<br />
              <span className="gradient-text">experiences that last</span>
            </h2>
            <div style={{ height: 2, width: 60, background: 'linear-gradient(90deg, var(--accent-cyan), transparent)', marginBottom: 28, borderRadius: 1 }} />
            <p style={{ color: 'var(--text-muted)', marginBottom: 20, lineHeight: 1.8 }}>
              I'm a Senior React Native Engineer based in Pakistan with over 5 years of hands-on experience shipping iOS and Android applications used by real people worldwide.
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
              My work spans mental health platforms, social discovery apps, and polished consumer experiences. I care deeply about performance, accessibility, and clean architecture — and I bring that same discipline to every freelance engagement.
            </p>
          </div>
          <div>
            <div className="card" style={{ padding: 28 }}>
              <div className="section-label" style={{ marginBottom: 20 }}>What I bring</div>
              {[
                { icon: "⚡", title: "Performance-First", desc: "Hermes engine, lazy loading, and Reanimated worklets for 60fps UIs." },
                { icon: "🏗️", title: "Scalable Architecture", desc: "Feature-based module structure, domain-driven design, clean code patterns." },
                { icon: "🔄", title: "Full Delivery Cycle", desc: "From wireframes to App Store release, CI/CD with Fastlane and GitHub Actions." },
                { icon: "🤝", title: "Client Partnership", desc: "Clear communication, regular demos, and proactive problem-solving." }
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  style={{ display: 'flex', gap: 16, marginBottom: 22, alignItems: 'flex-start' }}
                >
                  <div style={{ fontSize: 20, marginTop: 2, flexShrink: 0 }}>{item.icon}</div>
                  <div>
                    <div className="font-display" style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{item.title}</div>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6 }}>{item.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>
    </section>
  )
}

function SkillsSection() {
  return (
    <section id="skills" style={{ padding: '100px 0', background: 'rgba(0,0,0,0.2)', position: 'relative' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px' }}>
        <RevealSection>
          <div style={{ marginBottom: 56, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="section-label" style={{ marginBottom: 12 }}>Technical Skills</div>
              <h2 className="font-display" style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
                Full-spectrum mobile<br /><span className="gradient-text">engineering toolkit</span>
              </h2>
            </div>
            <p style={{ color: 'var(--text-muted)', maxWidth: 320, fontSize: 14, lineHeight: 1.7 }}>
              10 skill domains covering everything from state management to deployment pipelines.
            </p>
          </div>
        </RevealSection>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: 20 }}>
          {skillGroups.map((group, gi) => (
            <RevealSection key={group.category} delay={gi * 0.04}>
              <div className="card" style={{ padding: 24, height: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                  <span style={{ fontSize: 18 }}>{group.icon}</span>
                  <div className="skill-category-title">{group.category}</div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {group.skills.map(skill => (
                    <motion.span
                      key={skill}
                      className="skill-pill"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectsSection() {
  return (
    <section id="projects" style={{ padding: '100px 32px', maxWidth: 1100, margin: '0 auto' }}>
      <RevealSection>
        <div style={{ marginBottom: 56 }}>
          <div className="section-label" style={{ marginBottom: 12 }}>Selected Work</div>
          <h2 className="font-display" style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
            Apps shipped to<br /><span className="gradient-text">real users</span>
          </h2>
        </div>
      </RevealSection>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        {projects.map((project, i) => (
          <RevealSection key={project.name} delay={i * 0.08}>
            <div className="card" style={{ padding: '40px 40px 36px' }}>
              <div className="project-num">{String(i + 1).padStart(2, '0')}</div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 32, alignItems: 'start' }}>
                <div>
                  {/* Header */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8, flexWrap: 'wrap' }}>
                    <h3 className="font-display" style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.01em' }}>{project.name}</h3>
                    <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500 }}>— {project.tagline}</span>
                  </div>

                  <div className="accent-line" style={{ width: 48, marginBottom: 18 }} />

                  <p style={{ color: 'var(--text-muted)', lineHeight: 1.75, fontSize: 15, marginBottom: 24, maxWidth: 580 }}>
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 24 }}>
                    {project.highlights.map(h => (
                      <div key={h} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-muted)' }}>
                        <div style={{ width: 5, height: 5, borderRadius: '50%', background: project.color, flexShrink: 0 }} />
                        {h}
                      </div>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
                    {project.tech.map(t => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>

                  {/* Store links */}
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    {project.platforms.map(p => (
                      <motion.a
                        key={p.label}
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="store-badge"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        {p.label === 'App Store' ? '🍎' : '🤖'} {p.label} ↗
                      </motion.a>
                    ))}
                  </div>
                </div>

                {/* Visual accent */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
                  style={{
                    width: 72,
                    height: 120,
                    borderRadius: 18,
                    border: `2px solid ${project.color}40`,
                    background: `${project.color}08`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 28,
                    flexShrink: 0,
                    boxShadow: `0 0 40px ${project.color}15`,
                  }}
                >
                  {['🧠', '📍', '🦅'][i]}
                </motion.div>
              </div>
            </div>
          </RevealSection>
        ))}
      </div>
    </section>
  )
}

function ContactSection() {
  const [copied, setCopied] = useState(false)
  const copy = (text) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" style={{ padding: '100px 32px 120px', position: 'relative', overflow: 'hidden' }}>
      <div className="glow-orb" style={{ width: 600, height: 600, background: 'radial-gradient(circle, rgba(0,180,216,0.07) 0%, transparent 65%)', top: -100, left: '50%', transform: 'translateX(-50%)' }} />

      <div style={{ maxWidth: 700, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <RevealSection>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div className="section-label" style={{ marginBottom: 16, display: 'block' }}>Get In Touch</div>
            <h2 className="font-display" style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.1, marginBottom: 20 }}>
              Ready to build<br /><span className="gradient-text">something great?</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: 16, lineHeight: 1.75 }}>
              I'm available for freelance projects, long-term contracts, and technical consulting.<br />
              Let's discuss what you're building.
            </p>
          </div>
        </RevealSection>

        <RevealSection delay={0.1}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 36 }}>
            <motion.div
              className="contact-item"
              whileHover={{ x: 5 }}
              onClick={() => copy('msaad9124@gmail.com')}
              style={{ cursor: 'pointer' }}
            >
              <div style={{ width: 42, height: 42, borderRadius: 10, background: 'rgba(0,229,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>✉️</div>
              <div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 2 }}>Email</div>
                <div style={{ fontSize: 15, fontWeight: 500 }}>msaad9124@gmail.com</div>
              </div>
              <AnimatePresence>
                {copied && (
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--accent-green)' }}>
                    ✓ Copied!
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>

            <motion.div className="contact-item" whileHover={{ x: 5 }}>
              <div style={{ width: 42, height: 42, borderRadius: 10, background: 'rgba(0,229,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>📞</div>
              <div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 2 }}>Phone / WhatsApp</div>
                <div style={{ fontSize: 15, fontWeight: 500 }}>+92 311 128959</div>
              </div>
            </motion.div>

            <motion.div className="contact-item" whileHover={{ x: 5 }}>
              <div style={{ width: 42, height: 42, borderRadius: 10, background: 'rgba(0,229,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>🌍</div>
              <div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 2 }}>Availability</div>
                <div style={{ fontSize: 15, fontWeight: 500 }}>Remote · Worldwide · Flexible timezone</div>
              </div>
            </motion.div>
          </div>
        </RevealSection>

        <RevealSection delay={0.2}>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.a
              href="mailto:msaad9124@gmail.com"
              className="btn-primary"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Send a Message ✉️
            </motion.a>
            <motion.a
              href="/Muhammad_Saad_Resume.pdf"
              className="btn-outline"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Download Resume ↗
            </motion.a>
          </div>
        </RevealSection>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '24px 32px', textAlign: 'center' }}>
      <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
        Built by <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>Muhammad Saad</span> · Senior React Native Engineer · {new Date().getFullYear()}
      </p>
    </footer>
  )
}

// ─── Main ────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <HeroSection />
        <div className="divider" />
        <AboutSection />
        <SkillsSection />
        <div className="divider" />
        <ProjectsSection />
        <div className="divider" />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
