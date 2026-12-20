import content from "../data/content.json";

const { about, skillGroups } = content;

export default function About() {
  return (
    <section className="section" id="about">
      <h2 className="section__title">
        <span className="mono section__num" aria-hidden="true">
          01.
        </span>
        About
      </h2>

      <div className="prose">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <ul className="skills">
        {skillGroups.map((group) => (
          <li className="skills__group" key={group.label}>
            <span className="skills__label">{group.label}</span>
            <span className="skills__items">{group.items.join(", ")}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
