import content from "../data/content.json";
import { images } from "../data/images.js";

const { featuredProjects, otherProjects } = content;

export default function Projects() {
  return (
    <section className="section" id="projects">
      <h2 className="section__title">
        <span className="mono section__num" aria-hidden="true">
          03.
        </span>
        Projects
      </h2>

      <ul className="featured">
        {featuredProjects.map((project) => (
          <li className="featured__row" key={project.title}>
            <div className="featured__head">
              <h3 className="featured__title">{project.title}</h3>
              {project.period && (
                <span className="mono featured__period">
                  {project.role}, {project.period}
                </span>
              )}
            </div>
            <p className="featured__blurb">{project.blurb}</p>
            <p className="featured__stack">{project.stack.join(", ")}</p>
            {project.links.length > 0 && (
              <p className="featured__links">
                {project.links.map((link) => (
                  <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                ))}
              </p>
            )}
          </li>
        ))}
      </ul>

      <h3 className="other__heading">Earlier projects</h3>
      <ul className="other">
        {otherProjects.map((project) => (
          <li className="other__card" key={project.title}>
            <img src={images[project.imageKey]} alt="" loading="lazy" />
            <div>
              <h4>{project.title}</h4>
              <p>{project.blurb}</p>
              <p className="other__links">
                {project.links.map((link) => (
                  <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                ))}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
