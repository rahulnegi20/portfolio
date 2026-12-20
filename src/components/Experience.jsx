import { useId, useState } from "react";
import content from "../data/content.json";

const { experience } = content;

export default function Experience() {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const job = experience[active];

  return (
    <section className="section" id="experience">
      <h2 className="section__title">
        <span className="mono section__num" aria-hidden="true">
          02.
        </span>
        Experience
      </h2>

      <div className="jobs">
        <div className="jobs__tabs" role="tablist" aria-label="Companies" aria-orientation="vertical">
          {experience.map((job, i) => (
            <button
              key={job.company}
              id={`${baseId}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={active === i}
              aria-controls={`${baseId}-panel-${i}`}
              className={`jobs__tab${active === i ? " is-active" : ""}`}
              onClick={() => setActive(i)}
            >
              {job.company}
            </button>
          ))}
        </div>

        <div
          className="jobs__panel"
          id={`${baseId}-panel-${active}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active}`}
          key={active}
        >
          <h3 className="jobs__role">
            {job.role} <span className="jobs__at">@ {job.company}</span>
          </h3>
          <p className="mono jobs__period">
            {job.period}, {job.place}
          </p>
          <ul className="jobs__highlights">
            {job.highlights.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className="jobs__stack">{job.stack.join(", ")}</p>
        </div>
      </div>
    </section>
  );
}
