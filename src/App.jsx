import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, MotionConfig, useScroll, useInView, animate } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { roles, stats, skills, timeline, projects, certs, links } from './data';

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

export default function App() {
  const { scrollYProgress } = useScroll();
  const [filter, setFilter] = useState('All');
  const [theme, setTheme] = useState(getInitialTheme);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch { /* ignore storage errors */ }
  }, [theme]);
  const cats = ['All', ...new Set(projects.map(p => p.cat))];
  const resume = import.meta.env.BASE_URL + 'Sadvik_Kumar_Resume.pdf';
  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  return (
    <MotionConfig reducedMotion="user">
      <Network theme={theme} />
      <motion.div className="bar" style={{ scaleX: scrollYProgress }} />
      <nav>
        {['About', 'Skills', 'Experience', 'Projects', 'Certificates', 'Contact'].map(n => <a key={n} href={'#' + n.toLowerCase()}>{n}</a>)}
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
          <p>Hi, I’m</p>
          <h1 aria-label="Sadvik Kumar">{[...'Sadvik Kumar'].map((c, i) => (
            <motion.span aria-hidden="true" key={i} initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .06, type: 'spring' }}>{c === ' ' ? '\u00a0' : c}</motion.span>
          ))}</h1>
          <Typed />
          <div className="row">
            <a className="btn main" href="#projects">See my work</a>
            <a className="btn" href={resume} download>Download resume</a>
          </div>
        </header>

        <Section id="about" title="About me">
          <Reveal><p className="lead">Final-year B.Tech CSE (AI &amp; ML) student at Ellenki College of Engineering and Technology, Hyderabad. I enjoy building ML pipelines and end-to-end projects, from data and models to APIs and a working interface.</p></Reveal>
          <div className="grid four">{stats.map(s => <Count key={s.label} {...s} />)}</div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="grid">{skills.map(([name, list], i) => (
            <Reveal key={name} delay={i * .08} className="card">
              <h3>{name}</h3>
              <div className="tags">{list.split(', ').map(t => <span key={t}>{t}</span>)}</div>
            </Reveal>
          ))}</div>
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

        <Section id="certificates" title="Certificates & leadership">
          <div className="grid">{certs.map(c => (
            <Reveal key={c.title} className="card"><h3>{c.title}</h3><p>{c.text}</p>{c.url && <A href={c.url}>View certificate ↗</A>}</Reveal>
          ))}</div>
        </Section>

        <Section id="contact" title="Let’s work together">
          <Reveal><p className="lead">I’m looking for software and AI/ML opportunities.</p>
            <div className="row">
              <a className="btn main" href={'mailto:' + links.email}>Email me</a>
              <A className="btn" href={links.linkedin}>LinkedIn</A>
              <A className="btn" href={links.github}>GitHub</A>
            </div>
          </Reveal>
        </Section>
      </main>
      <footer>© {new Date().getFullYear()} Sadvik Kumar</footer>
    </MotionConfig>
  );
}
