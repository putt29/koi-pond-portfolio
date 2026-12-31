import { ArrowUpRight, Mail } from 'lucide-react'
import { profile } from '../data/content'
import { photo, playlist, playlistUrl, skills, socials, software } from '../data/extra'

export default function About() {
  return (
    <section id="profile">
      <h2 className="folio" style={{ width: 'min(620px, 82%)' }}><img className="lettering" src="/assets/typography/profile.webp" alt="Profile" width={1011} height={178} /></h2>
      <div className="about">
        <div className="panel frame"><img src={photo} alt={`Foto ${profile.name}`} /></div>
        <div className="panel" data-stagger>
          <p className="kind">ABOUT</p>
          <h2>{profile.name}</h2>
          <p className="hello">{profile.title}</p>
          <p>{profile.bio}</p>
          <h3>Education</h3><p>{profile.education}</p>
          <h3>Experience</h3><p>{profile.experience}</p>
        </div>
        <div className="panel">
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
        </div>
      </div>
      <h2>Skills &amp; Software</h2>
      <div className="panel duo">
        <div>
          <h3>Skills</h3>
          <ul className="list" data-stagger>{skills.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
        <div>
          <h3>Software</h3>
          <ul className="soft" data-stagger>{software.map((s) => <li key={s.name}><img className="ico" src={s.icon} alt="" />{s.name}</li>)}</ul>
        </div>
      </div>
      <h2>Education &amp; Experience</h2>
      <div className="panel">
        <ol className="flow">
          <li><b>Education</b><br />{profile.education}</li>
          <li><b>Experience</b><br />{profile.experience}</li>
        </ol>
      </div>
      <h2>My Playlist</h2>
      <div className="panel play">
        <iframe title="My Playlist di Spotify" src={`https://open.spotify.com/embed/playlist/${playlist}`} height="420" loading="lazy" allow="clipboard-write; encrypted-media; fullscreen; picture-in-picture" />
        <a className="open" href={playlistUrl} target="_blank" rel="noopener noreferrer">Open in Spotify</a>
      </div>
    </section>
  )
}
