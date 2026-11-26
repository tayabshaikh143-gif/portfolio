import { education } from "../data/content";
import { Reveal } from "../motion";
import Section from "./Section";

export default function Education() {
  return (
    <Section
      id="education"
      number="04"
      title="Education"
      intro="A structured foundation in software engineering, supported by independent learning and practice."
      className="education"
    >
      <Reveal as="article" className="education__card" y={22}>
        <div className="education__year-panel" aria-hidden="true">
          <span className="education__year">2027</span>
          <span className="education__year-label">Expected graduation</span>
          <span className="education__year-rule" />
          <span className="education__year-code">SE</span>
        </div>

        <div className="education__body">
          <div className="education__heading">
            <div>
              <p className="education__institution">{education.institution}</p>
              <h3>{education.degree}</h3>
            </div>
            <span className="status-tag">Degree in progress</span>
          </div>

          <p className="education__overview">{education.overview}</p>

          <dl className="education__details">
            <div>
              <dt>Department</dt>
              <dd>{education.department}</dd>
            </div>
            <div>
              <dt>Expected graduation</dt>
              <dd>{education.graduation}</dd>
            </div>
          </dl>

          <ul className="education__highlights">
            {education.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
