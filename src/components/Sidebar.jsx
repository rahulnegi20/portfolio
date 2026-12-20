import content from "../data/content.json";
import ThemeToggle from "./ThemeToggle.jsx";

const { profile, nav: sections } = content;

export default function Sidebar() {
  return (
    <header className="sidebar">
      <div className="sidebar__intro reveal" style={{ "--d": "0" }}>
        <a href="#top" className="sidebar__name">
          {profile.name}
        </a>
        <p className="sidebar__role">{profile.role}</p>
        <p className="sidebar__location">{profile.location}</p>
      </div>

      <nav className="sidebar__nav" aria-label="Sections">
        {sections.map((s, i) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="reveal"
            style={{ "--d": `${(i + 1) * 60}ms` }}
          >
            <span className="sidebar__nav-num" aria-hidden="true">
              0{i + 1}
            </span>
            {s.label}
          </a>
        ))}
      </nav>

      <div
        className="sidebar__social reveal"
        style={{ "--d": `${(sections.length + 1) * 60}ms` }}
      >
        {profile.social.map((link) => (
          <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
            {link.label}
          </a>
        ))}
        <ThemeToggle />
      </div>
    </header>
  );
}
