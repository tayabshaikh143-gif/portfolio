import { achievements } from "../data/content";
import { Reveal } from "../motion";
import Section from "./Section";

export default function Achievements() {
  return (
    <Section
      id="achievements"
      number="09"
      title="Achievements & awards"
      intro={achievements.intro}
      className="achievements"
      tone="tint"
    >
      <Reveal className="achievements__layout" y={20}>
        <div className="achievements__record">
          <span className="achievements__dash" aria-hidden="true">
            —
          </span>
          <div>
            <h3>{achievements.status}</h3>
            <p>{achievements.body}</p>
          </div>
        </div>

        <div className="achievements__next">
          <h3 className="small-heading">What I am working toward</h3>
          <ol>
            {achievements.next.map((item, index) => (
              <li key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </Section>
  );
}
