import { FiArrowUpRight } from "react-icons/fi";
import { objective } from "../data/content";
import { Reveal } from "../motion";
import Section from "./Section";

export default function Objective() {
  return (
    <Section
      id="objective"
      number="03"
      title="Career objective"
      intro="A direction built on fundamentals, curiosity, and the intent to make useful things."
      tone="dark"
      className="objective"
      headerAside={
        <a className="text-link text-link--light" href="#contact">
          Discuss an opportunity
          <FiArrowUpRight aria-hidden="true" />
        </a>
      }
    >
      <Reveal className="objective__layout" y={22}>
        <div className="objective__statement">
          <h3>{objective.statement}</h3>
          <p>{objective.body}</p>
        </div>

        <ol className="objective__pillars">
          {objective.pillars.map((pillar, index) => (
            <li key={pillar.title}>
              <span className="objective__pillar-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="objective__pillar-label">{pillar.label}</span>
              <h4>{pillar.title}</h4>
              <p>{pillar.body}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
