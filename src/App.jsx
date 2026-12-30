import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, MotionConfig, useScroll, useInView, animate } from 'framer-motion';
import { Sun, Moon, Mail, X, Copy, Check, ExternalLink, GraduationCap, LayoutGrid, Server, Database, BrainCircuit, ArrowRight } from 'lucide-react';
import { roles, heroSummary, heroStacks, stats, education, skills, timeline, projects, certs, links } from './data';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const getInitialTheme = () => {
  try {
    return localStorage.getItem('theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
};

function Network({ theme }) {
  const ref = useRef(null);
  const themeRef = useRef(theme);
  useEffect(() => { themeRef.current = theme; }, [theme]);

  useEffect(() => {
    const c = ref.current, x = c.getContext('2d');
    let w, h, raf, pts;
    const mouse = { x: -999, y: -999 };
    const size = () => {
      w = c.width = innerWidth; h = c.height = innerHeight;
      pts = Array.from({ length: Math.min(80, w / 14) }, () => ({ x: Math.random() * w, y: Math.random() * h, a: Math.random() - .5, b: Math.random() - .5 }));
      if (calm()) draw();
    };
    const line = (p, q, d, rgb) => { const l = Math.hypot(p.x - q.x, p.y - q.y); if (l < d) { x.strokeStyle = `rgba(${rgb},${(1 - l / d) * .35})`; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke(); } };
    function draw() {
      const light = themeRef.current === 'light';
      const rgb = light ? '2,132,199' : '110,200,255';
      x.clearRect(0, 0, w, h);
      pts.forEach((p, i) => {
        p.x += p.a * .5; p.y += p.b * .5;
        if (p.x < 0 || p.x > w) p.a *= -1;
        if (p.y < 0 || p.y > h) p.b *= -1;
        x.fillStyle = light ? '#0284c7' : '#7dd3fc'; x.fillRect(p.x, p.y, 2, 2);
        pts.slice(i + 1).forEach(q => line(p, q, 120, rgb));
        line(p, mouse, 180, rgb);
      });
      if (!calm()) raf = requestAnimationFrame(draw);
    }
    const move = e => { mouse.x = e.clientX; mouse.y = e.clientY; };
    size(); if (!calm()) draw();
    addEventListener('resize', size); addEventListener('pointermove', move);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('pointermove', move); };
  }, []);
  useEffect(() => {
    if (!calm()) return;
    const c = ref.current;
    if (c) window.dispatchEvent(new Event('resize'));
  }, [theme]);
  return <canvas ref={ref} className="net" />;
}

function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || calm() || !window.matchMedia('(pointer: fine)').matches) return;
    let raf = 0;
    let active = false;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };

    const tick = () => {
      cur.x += (target.x - cur.x) * 0.18;
      cur.y += (target.y - cur.y) * 0.18;
      el.style.transform = `translate3d(${cur.x - 160}px, ${cur.y - 160}px, 0)`;
      if (Math.hypot(target.x - cur.x, target.y - cur.y) > 0.5) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const move = e => {
      if (e.pointerType !== 'mouse') return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (!active) {
        active = true;
        cur.x = target.x;
        cur.y = target.y;
        el.style.opacity = '1';
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const leave = () => {
      active = false;
      el.style.opacity = '0';
    };

    addEventListener('pointermove', move, { passive: true });
    document.addEventListener('mouseleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', move);
      document.removeEventListener('mouseleave', leave);
    };
  }, []);
  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}

function Typed() {
  const [s, set] = useState({ i: 0, n: 0, del: false });
  useEffect(() => {
    const word = roles[s.i];
    const full = !s.del && s.n === word.length;
    const t = setTimeout(() => set(full ? { ...s, del: true }
      : s.del && s.n === 0 ? { i: (s.i + 1) % roles.length, n: 0, del: false }
      : { ...s, n: s.n + (s.del ? -1 : 1) }), full ? 1600 : s.del ? 35 : 75);
    return () => clearTimeout(t);
  }, [s]);
  return <p className="typed">{roles[s.i].slice(0, s.n)}<i /></p>;
}

function Count({ to, dec = 0, label }) {
  const ref = useRef(null), seen = useInView(ref, { once: true });
  const [v, set] = useState(0);
  useEffect(() => { if (seen) return animate(0, to, { duration: 1.6, onUpdate: set }).stop; }, [seen, to]);
  return <div className="card stat" ref={ref}><b>{v.toFixed(dec)}</b><span>{label}</span></div>;
}

const Reveal = ({ children, delay = 0, ...p }) => (
  <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .6, delay }} {...p}>{children}</motion.div>
);

const tilt = e => {
  if (calm() || e.pointerType !== 'mouse') return;
  const el = e.currentTarget, r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  el.style.transform = `perspective(800px) rotateX(${(.5 - y) * 8}deg) rotateY(${(x - .5) * 8}deg)`;
  el.style.setProperty('--x', x * 100 + '%'); el.style.setProperty('--y', y * 100 + '%');
};
const flat = e => { e.currentTarget.style.transform = ''; };

const Section = ({ id, title, children }) => (
  <section id={id}><Reveal><h2>{title}</h2></Reveal>{children}</section>
);
const A = ({ href, children, ...p }) => <a href={href} target="_blank" rel="noreferrer" {...p}>{children}</a>;

function EmailModal({ open, onClose, email }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = e => { if (e.key === 'Escape') onClose(); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { /* ignore clipboard errors */ }
  };

  const options = [
    { name: 'Gmail', hint: 'Open in Gmail web', href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`, external: true },
    { name: 'Outlook', hint: 'Open in Outlook web', href: `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(email)}`, external: true },
    { name: 'Default Mail App', hint: 'Use device mail client', href: `mailto:${email}`, external: false }
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="modal-back" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="email-modal-title"
            initial={{ opacity: 0, scale: .92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: .92, y: 16 }}
            transition={{ duration: .2 }}
            onClick={e => e.stopPropagation()}
          >
            <div className="modal-head">
              <div>
                <h3 id="email-modal-title">Send an email</h3>
                <p className="modal-sub">{email}</p>
              </div>
              <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="modal-list">
              {options.map(o => (
                <a
                  key={o.name}
                  className="modal-opt"
                  href={o.href}
                  target={o.external ? '_blank' : undefined}
                  rel={o.external ? 'noreferrer' : undefined}
                  onClick={onClose}
                >
                  <div>
                    <strong>{o.name}</strong>
                    <small>{o.hint}</small>
                  </div>
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              ))}
              <button type="button" className="modal-opt" onClick={copy}>
                <div>
                  <strong>{copied ? 'Copied!' : 'Copy email address'}</strong>
                  <small>{email}</small>
                </div>
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const STACK_ICONS = {
  frontend: LayoutGrid,
  backend: Server,
  database: Database,
  ai: BrainCircuit
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const [filter, setFilter] = useState('All');
  const [skillFilter, setSkillFilter] = useState('All');
  const [theme, setTheme] = useState(getInitialTheme);
  const [emailOpen, setEmailOpen] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch { /* ignore storage errors */ }
  }, [theme]);
  const cats = ['All', ...new Set(projects.map(p => p.cat))];
  const skillCats = ['All', ...new Set(skills.map(s => s.group))];
  const resume = import.meta.env.BASE_URL + 'Sadvik_Kumar_Resume.pdf';
  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  return (
    <MotionConfig reducedMotion="user">
      <Network theme={theme} />
      <CursorGlow />
      <motion.div className="bar" style={{ scaleX: scrollYProgress }} />
      <nav>
        {['About', 'Education', 'Skills', 'Experience', 'Projects', 'Certificates', 'Contact'].map(n => <a key={n} href={'#' + n.toLowerCase()}>{n}</a>)}
        <button
          type="button"
          className="theme-btn"
          onClick={() => setTheme(nextTheme)}
          aria-label={`Switch to ${nextTheme} mode`}
          title={`Switch to ${nextTheme} mode`}
        >
          {theme === 'dark' ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
          <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>
      </nav>
      <main>
        <header>
          <div className="hero-intro">
            <p>Hi, I’m</p>
            <h1 aria-label="Sadvik Kumar">{[...'Sadvik Kumar'].map((c, i) => (
              <motion.span aria-hidden="true" key={i} initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .06, type: 'spring' }}>{c === ' ' ? '\u00a0' : c}</motion.span>
            ))}</h1>
            <Typed />
            <p className="hero-summary">{heroSummary}</p>
            <div className="row">
              <a className="btn main" href="#projects">See my work</a>
              <a className="btn" href={resume} download>Download resume</a>
            </div>
            <div className="socials">
              <button type="button" className="social-pill" onClick={() => setEmailOpen(true)} aria-label="Email me">
                <Mail size={16} aria-hidden="true" />
                <span>Email</span>
              </button>
              <A className="social-pill" href={links.linkedin} aria-label="LinkedIn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
                <span>LinkedIn</span>
              </A>
              <A className="social-pill" href={links.github} aria-label="GitHub">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>
                <span>GitHub</span>
              </A>
              {links.instagram && (
                <A className="social-pill" href={links.instagram} aria-label="Instagram">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                  <span>Instagram</span>
                </A>
              )}
            </div>
          </div>

          <motion.aside className="card hero-box" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .25 }}>
            <div className="card-head">
              <span className="edu-meta">Core Stack</span>
              <a className="hero-more" href="#skills" onClick={() => setSkillFilter('All')}>All skills ↗</a>
            </div>
            <div className="hero-stack">
              {heroStacks.map(s => {
                const Icon = STACK_ICONS[s.key];
                return (
                  <a
                    key={s.key}
                    href="#skills"
                    className="hero-skill-item"
                    onClick={() => setSkillFilter(s.group)}
                  >
                    <span className="hero-skill-icon"><Icon size={18} aria-hidden="true" /></span>
                    <div className="hero-skill-text">
                      <strong>{s.title}</strong>
                      <span>{s.items}</span>
                    </div>
                    <ArrowRight size={15} className="hero-skill-arrow" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </motion.aside>
        </header>

        <Section id="about" title="About me">
          <Reveal><p className="lead">I focus on turning machine learning research and system design into reliable, usable software—spanning RAG pipelines, deep learning models, REST APIs, programmable networking, and responsive interfaces.</p></Reveal>
          <div className="grid four">{stats.map(s => <Count key={s.label} {...s} />)}</div>
        </Section>

        <Section id="education" title="Education">
          <div className="grid">{education.map((e, i) => (
            <Reveal key={e.school} delay={i * .08} className="card edu-card">
              <div className="card-head">
                <span className="edu-meta"><GraduationCap size={16} aria-hidden="true" /> {e.period}{e.location ? ` · ${e.location}` : ''}</span>
                <span className="score-badge">{e.score}</span>
              </div>
              <h3>{e.degree}</h3>
              <p className="edu-school">{e.school}</p>
              <div className="tags">{e.highlights.split(', ').map(h => <span key={h}>{h}</span>)}</div>
            </Reveal>
          ))}</div>
        </Section>

        <Section id="skills" title="Skills & technologies">
          <div className="row">{skillCats.map(c => <button key={c} className={'btn' + (c === skillFilter ? ' main' : '')} aria-pressed={c === skillFilter} onClick={() => setSkillFilter(c)}>{c}</button>)}</div>
          <motion.div layout className="grid">
            <AnimatePresence mode="popLayout">
              {skills.filter(s => skillFilter === 'All' || s.group === skillFilter).map(s => {
                const items = s.list.split(', ');
                return (
                  <motion.div layout key={s.name} initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .9 }}>
                    <article className="card skill-card">
                      <div className="card-head">
                        <h3>{s.name}</h3>
                        <span className="count-badge">{items.length}</span>
                      </div>
                      <div className="tags">{items.map(t => <span key={t}>{t}</span>)}</div>
                    </article>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </Section>

        <Section id="experience" title="Experience">
          <div className="line">{timeline.map(t => (
            <Reveal key={t.title} className="card">
              <small>{t.when}</small><h3>{t.title}</h3><p>{t.text}</p>
              <A href={t.url}>View certificate ↗</A>
            </Reveal>
          ))}</div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="row">{cats.map(c => <button key={c} className={'btn' + (c === filter ? ' main' : '')} aria-pressed={c === filter} onClick={() => setFilter(c)}>{c}</button>)}</div>
          <motion.div layout className="grid">
            <AnimatePresence mode="popLayout">
              {projects.filter(p => filter === 'All' || p.cat === filter).map(p => (
                <motion.div layout key={p.name} initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .85 }}>
                  <article className="card tilt" onPointerMove={tilt} onPointerLeave={flat}>
                    <small>{p.cat}</small><h3>{p.name}</h3><p>{p.text}</p>
                    <div className="tags">{p.tags.split(', ').map(t => <span key={t}>{t}</span>)}</div>
                    <div className="row"><A href={links.github + '/' + p.repo}>Code ↗</A>{p.live && <A href={p.live}>Live demo ↗</A>}</div>
                  </article>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </Section>

        <Section id="certificates" title="Certificates">
          <div className="grid">{certs.map(c => (
            <Reveal key={c.title} className="card"><h3>{c.title}</h3><p>{c.text}</p>{c.url && <A href={c.url}>View certificate ↗</A>}</Reveal>
          ))}</div>
        </Section>

        <Section id="contact" title="Let’s work together">
          <Reveal><p className="lead">I’m looking for software and AI/ML opportunities.</p>
            <div className="row">
              <button type="button" className="btn main" onClick={() => setEmailOpen(true)}>Email me</button>
              <A className="btn" href={links.linkedin}>LinkedIn</A>
              <A className="btn" href={links.github}>GitHub</A>
              {links.instagram && <A className="btn" href={links.instagram}>Instagram</A>}
            </div>
          </Reveal>
        </Section>
      </main>
      <footer>© {new Date().getFullYear()} Sadvik Kumar</footer>
      <EmailModal open={emailOpen} onClose={() => setEmailOpen(false)} email={links.email} />
    </MotionConfig>
  );
}
