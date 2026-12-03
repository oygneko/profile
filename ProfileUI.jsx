import { profile } from "../data/profile.js";
import GlassCard from "./GlassCard.jsx";

export default function ProfileUI({ onOpen }) {
  const open = (key, eyebrow, title, content) => onOpen({ key, eyebrow, title, content });
  const introContent = (
    <div className="info-list">
      {profile.intro.map(([label, value]) => <div className="info-row" key={label}><b>{label}</b><p>{value}</p></div>)}
    </div>
  );
  const favoriteContent = (
    <div className="info-list">
      {profile.favorites.map(([label, value]) => <div className="info-row" key={label}><b>{label}</b><p>{value}</p></div>)}
    </div>
  );
  const worksContent = (
    <div className="work-list">
      {profile.works.map((work, i) => (
        <article className="work-item" key={i}>
          <h3>{work.title}</h3><p>{work.description}</p>
          {work.url && <a href={work.url} target="_blank" rel="noreferrer">VIEW WORK ↗</a>}
        </article>
      ))}
    </div>
  );

  return (
    <div className="ui-layer">
      <header className="hero-heading">
        <p className="eyebrow">WELCOME TO MY LITTLE WORLD</p>
        <h1>{profile.name}<span>.</span></h1>
        <p>{profile.subtitle}</p>
      </header>

      <nav className="card-menu" aria-label="プロフィールメニュー">
        <GlassCard title="About me" subtitle="01 / PROFILE" onClick={() => open("about", "01 / PROFILE", "About me", introContent)} />
        <GlassCard title="Favorites" subtitle="02 / MY PICKS" onClick={() => open("favorites", "02 / MY PICKS", "Favorites", favoriteContent)} />
        <GlassCard title="Works" subtitle="03 / CREATIONS" onClick={() => open("works", "03 / CREATIONS", "Works", worksContent)} />
      </nav>

      <footer className="social-links">
        <span>FIND ME</span>
        {profile.links.map(link => <a key={link.label} href={link.url} target="_blank" rel="noreferrer">{link.label} ↗</a>)}
      </footer>
      <p className="scene-hint">Tap the little bunny</p>
    </div>
  );
}
