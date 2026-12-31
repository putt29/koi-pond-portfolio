import { lazy, Suspense, useEffect, useState } from 'react'
import { categories, nav, projects, workflow } from './data/content'
import { socials } from './data/extra'
import { goTo, useMotion } from './motion/useMotion'
import About from './sections/About'
import CloudWelcome from './sections/CloudWelcome'
import './motion/v2.css'
import './styles/fonts.css'

const Pond = lazy(() => import('./three/Pond'))

function Flow({ items }: { items: string[] }) {
  return <ol className="flow">{items.map((s) => <li key={s}>{s}</li>)}</ol>
}

export default function App() {
  const [active, setActive] = useState('opening')
  const [reduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  useMotion()

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }), { rootMargin: '-45% 0px -54%' })
    document.querySelectorAll('main > section').forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
        <filter id="wave">
          <feTurbulence baseFrequency="0.012 0.05" numOctaves="1" />
          <feDisplacementMap in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <Suspense fallback={null}><Pond paused={reduced} /></Suspense>
      <nav aria-label="Utama">
        {nav.map((n) => {
          const id = n.toLowerCase()
          return <a key={n} href={`#${id}`} aria-current={active === id || undefined} onClick={(e) => { e.preventDefault(); goTo(id) }}>{n}</a>
        })}
      </nav>
      <main>
        <section id="opening">
          <div className="hero">
            <div className="wave">
              <CloudWelcome />
              <p><img src="/assets/typography/ratu-putri-dk.webp" alt="Ratu Putri DK" style={{ width: 'min(900px,92vw)', height: 'auto', objectFit: 'contain', filter: 'drop-shadow(0 8px 14px #0a416899)' }} /></p>
              <h1>Where creativity meets technology.</h1>
            </div>
            <button onClick={() => goTo('profile')}>Explore Portfolio</button>
          </div>
        </section>
        <About />
        <section id="contents">
          <h2>Contents</h2>
          <div className="cats">
            {categories.map(([label, id]) => (
              <button key={id} className="panel cat" onClick={() => goTo(id)}>
                <span className="pad" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        </section>
        <section id="portfolio">
          <h2 className="folio"><img className="lettering" src="/assets/typography/portfolio.webp" alt="Portofolio" /></h2>
          <div className="grid">
            {projects.map((p, i) => (
              <article className={`panel c${i}`} id={p.id} key={p.name}>
                <button className="shot" aria-label={`Fokus ke ${p.name}`} onClick={(e) => goTo(e.currentTarget.parentElement!)}>
                  {p.image ? <img src={p.image} alt={p.name} loading="lazy" /> : 'Screenshot asli menyusul'}
                </button>
                <p className="kind">{p.kind}</p>
                <h3 className="big">{p.name}</h3>
                {p.text && <p>{p.text}</p>}
                {p.tags && <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>}
                {p.steps && <Flow items={p.steps} />}
              </article>
            ))}
            <article className="panel c5" id="workflow"><h3 className="big">My Workflow</h3><p>Alur proses VAMS-IBR.</p><Flow items={workflow} /></article>
          </div>
        </section>
        <section id="contact">
          <h2 className="folio" style={{ width: 'min(650px, 86%)' }}><img className="lettering" src="/assets/typography/contact.webp" alt="Contact" width={1064} height={170} /></h2>
          <div className="panel links" data-stagger>
            {socials.map((s) => <a className="open" key={s.name} href={s.url} target="_blank" rel="noopener noreferrer">{s.name}: {s.handle}</a>)}
          </div>
          <button className="ghost" onClick={() => goTo('opening')}>Kembali ke atas</button>
        </section>
      </main>
    </>
  )
}
