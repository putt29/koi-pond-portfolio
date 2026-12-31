import { lazy, Suspense, useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { categories, nav, profile, projects, workflow } from './data/content'

const Pond = lazy(() => import('./three/Pond'))
const go = (id: string) => document.getElementById(id)?.scrollIntoView()
const ripple = () => dispatchEvent(new Event('pond:ripple'))

function Flow({ items }: { items: string[] }) {
  return <ol className="flow">{items.map((s) => <li key={s}>{s}</li>)}</ol>
}

export default function App() {
  const [active, setActive] = useState('opening')
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }), { rootMargin: '-45% 0px -54%' })
    document.querySelectorAll('main > section').forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <Suspense fallback={null}><Pond paused={paused} /></Suspense>
      <nav aria-label="Utama">
        {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} aria-current={active === n.toLowerCase() || undefined}>{n}</a>)}
        <button className="icon" onClick={() => setPaused(!paused)} aria-label={paused ? 'Jalankan animasi' : 'Jeda animasi'}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>
      </nav>
      <main>
        <section id="opening">
          <p className="name">{profile.name}</p>
          <h1>Where creativity meets technology.</h1>
          <p>Welcome to my personal portfolio.</p>
          <div className="actions">
            <button onClick={() => { ripple(); setTimeout(() => go('profile'), paused ? 0 : 800) }}>Explore My Portfolio</button>
            <button className="ghost" onClick={() => go('profile')}>Skip Intro</button>
          </div>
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
            {categories.map(([label, id]) => <button key={id} className="pad" onClick={() => { ripple(); go(id) }}><span>{label}</span></button>)}
          </div>
        </section>
        <section id="portfolio">
          <h2>Portfolio</h2>
          {projects.map((p) => (
            <article className="panel" id={p.id} key={p.name}>
              <div className="shot">{p.image ? <img src={p.image} alt={p.name} loading="lazy" /> : 'Screenshot asli menyusul'}</div>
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
          <button className="ghost" onClick={() => go('opening')}>Kembali ke atas</button>
        </section>
      </main>
    </>
  )
}
