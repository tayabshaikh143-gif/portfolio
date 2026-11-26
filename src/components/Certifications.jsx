import { FiBookOpen } from "react-icons/fi";
import { certifications } from "../data/content";
import { Reveal } from "../motion";
import Section from "./Section";

export default function Certifications() {
  return (
    <Section
      id="certifications"
      number="09"
      title="Certifications & courses"
      intro={certifications.intro}
      className="certifications"
    >
      <Reveal className="credentials__grid" y={20}>
        <div className="credentials__status">
          <span className="credentials__icon" aria-hidden="true">
            <FiBookOpen />
          </span>
          <h3>{certifications.status}</h3>
          <p>{certifications.note}</p>
        </div>

        <div className="credentials__current">
          <h3 className="small-heading">Ongoing learning</h3>
          <ol className="credentials__list">
            {certifications.current.map((item, index) => (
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
