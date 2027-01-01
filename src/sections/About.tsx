import { ArrowUpRight, Mail } from 'lucide-react'
import { profile } from '../data/content'
import { cv, experience, photo, playlist, playlistUrl, skills, socials, software } from '../data/extra'

export default function About() {
  return (
    <section id="profile">
      <div className="pinbox">
        <h2 className="folio" style={{ width: 'min(430px, 70%)' }}><img className="lettering" src="/assets/typography/profile.webp" alt="Profile" width={1011} height={178} /></h2>
        <div className="track">
          <div className="slide">
            <div className="panel about-card">
              <img src={photo} alt={`Foto ${profile.name}`} />
              <div data-stagger>
                <h2>{profile.name}</h2>
                <p className="hello">{profile.title}</p>
                <p>{profile.bio}</p>
              </div>
            </div>
          </div>
          <div className="slide">
            <div className="panel">
              <h2>Skills &amp; Software</h2>
              <div className="duo">
                <ul className="list" data-stagger>{skills.map((s) => <li key={s}>{s}</li>)}</ul>
                <ul className="soft" data-stagger>{software.map((s) => <li key={s.name}><img className="ico" src={s.icon} alt="" />{s.name}</li>)}</ul>
              </div>
            </div>
          </div>
          <div className="slide">
            <div className="panel">
              <h2>Education</h2>
              <div data-stagger>
                <h3 className="big">STT Wastukancana</h3>
                <p>Teknik Informatika</p>
                <p>Semester 7</p>
                <p>2023 – Present</p>
              </div>
            </div>
          </div>
          <div className="slide">
            <div className="panel">
              <h2>Experience</h2>
              <div data-stagger>
                <h3 className="big">{experience.role}</h3>
                <p>{experience.company}</p>
                <p>{experience.period}</p>
                <ol className="flow">{experience.points.map((p) => <li key={p}>{p}</li>)}</ol>
              </div>
            </div>
          </div>
          <div className="slide">
            <div className="panel">
              <div className="band"><img src="/assets/typography/contact.webp" alt="Contact" /></div>
              <h3>Résumé &amp; Contact</h3>
              <div className="socials" data-stagger>
                {socials.map((s) => (
                  <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.icon ? <img className="ico" src={s.icon} alt="" /> : <Mail className="ico" />}
                    <ArrowUpRight size={16} />
                    <b>{s.name}</b>
                    <span>{s.handle}</span>
                  </a>
                ))}
              </div>
              <div className="cv" data-stagger>
                <a href={cv} target="_blank" rel="noopener noreferrer">View CV</a>
                <a href={cv} download="Ratu-Putri-CV.pdf">Download CV</a>
              </div>
            </div>
          </div>
          <div className="slide">
            <div className="panel play">
              <h2>My Playlist</h2>
              <div data-stagger>
                <iframe title="My Playlist di Spotify" src={`https://open.spotify.com/embed/playlist/${playlist}`} height="352" loading="lazy" allow="clipboard-write; encrypted-media; fullscreen; picture-in-picture" />
                <a className="open" href={playlistUrl} target="_blank" rel="noopener noreferrer">Open in Spotify</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
