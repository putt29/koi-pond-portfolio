import { lazy, Suspense, useEffect, useState } from 'react'
import { categories, nav, profile, projects, workflow } from './data/content'
import { goTo, useMotion } from './motion/useMotion'
import './motion/v2.css'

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
          <div className="wave">
            <img className="lettering" src="/assets/typography/ratu-putri-dk.webp" alt="Ratu Putri DK" />
            <h1>Where creativity meets technology.</h1>
          </div>
          <p>Welcome to my personal portfolio.</p>
          <button onClick={() => goTo('profile')}>Explore My Portfolio</button>
        </section>
        <section id="profile">
          <div className="panel profile">
            <div className="photo">{profile.photo ? <img src={profile.photo} alt={profile.name} /> : 'Foto profil menyusul'}</div>
            <div>
              <h2>{profile.title}</h2>
              <p>{profile.bio}</p>
              <h3>Pendidikan</h3><p>{profile.education}</p>
              <h3>Pengalaman</h3><p>{profile.experience}</p>
              <h3>Software</h3><ul className="tags">{profile.software.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          </div>
        </section>
        <section id="contents">
          <h2>Contents</h2>
          <div className="pads">
            {categories.map(([label, id]) => <button key={id} className="pad" onClick={() => goTo(id)}><span>{label}</span></button>)}
          </div>
        </section>
        <section id="portfolio">
          <h2 className="folio"><img className="lettering" src="/assets/typography/portfolio.webp" alt="Portofolio" /></h2>
          {projects.map((p) => (
            <article className="panel" id={p.id} key={p.name}>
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
          <article className="panel" id="workflow"><h3 className="big">My Workflow</h3><p>Alur proses VAMS-IBR.</p><Flow items={workflow} /></article>
        </section>
        <section id="contact">
          <h2>Contact</h2>
          <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
          <button className="ghost" onClick={() => goTo('opening')}>Kembali ke atas</button>
        </section>
      </main>
    </>
  )
}
