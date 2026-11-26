import { experience, workingPrinciples } from "../data/content";
import { Reveal, Stagger, StaggerItem } from "../motion";
import Section from "./Section";

export default function Experience() {
  return (
    <Section
      id="experience"
      number="08"
      title="Experience & training"
      intro="Practical experience, academic work, and the habits I am developing along the way."
      className="experience"
      tone="tint"
    >
      <Stagger as="ol" className="experience__list" amount={0.08}>
        {experience.map((item) => (
          <StaggerItem
            as="li"
            className="experience__item"
            key={`${item.number}-${item.role}`}
          >
            <div className="experience__marker" aria-hidden="true">
              <span>{item.number}</span>
            </div>

            <div className="experience__entry">
              <div className="experience__meta">
                <span>{item.type}</span>
                <span>{item.period}</span>
              </div>
              <h3>{item.role}</h3>
              <p className="experience__body">{item.body}</p>

              <ul className="experience__points">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal className="experience__principles" y={18}>
        <div className="experience__principles-head">
          <h3>How I work</h3>
          <p>
            Simple principles I want to carry from student projects into
            professional teams.
          </p>
        </div>

        <ol>
          {workingPrinciples.map((principle, index) => (
            <li key={principle.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h4>{principle.title}</h4>
                <p>{principle.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
