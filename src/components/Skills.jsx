import {
  SiCss,
  SiExpress,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNodedotjs,
  SiPython,
  SiReact,
} from "react-icons/si";
import { skills } from "../data/content";
import { Stagger, StaggerItem } from "../motion";
import Section from "./Section";

const iconMap = {
  javascript: SiJavascript,
  html: SiHtml5,
  css: SiCss,
  react: SiReact,
  mysql: SiMysql,
  node: SiNodedotjs,
  express: SiExpress,
  python: SiPython,
};

function SkillCard({ group }) {
  const isLearning = group.id === "learning";

  return (
    <StaggerItem
      as="article"
      className={`skill-card skill-card--${group.id}${
        isLearning ? " skill-card--learning" : ""
      }`}
    >
      <div className="skill-card__header">
        <div>
          <p className="skill-card__kicker">{group.kicker}</p>
          <h3>{group.title}</h3>
        </div>
        {isLearning ? (
          <span className="skill-card__badge">Active study</span>
        ) : null}
      </div>

      <p className="skill-card__description">{group.description}</p>

      <ul className="skill-list">
        {group.items.map((item) => {
          const Icon = iconMap[item.icon];
          return (
            <li
              className={`skill-item skill-item--${item.tone}`}
              key={item.name}
            >
              {Icon ? (
                <span className="skill-item__icon" aria-hidden="true">
                  <Icon />
                </span>
              ) : null}
              <span className="skill-item__name">{item.name}</span>
              {isLearning ? (
                <span className="skill-item__state">Learning</span>
              ) : null}
            </li>
          );
        })}
      </ul>
    </StaggerItem>
  );
}

export default function Skills() {
  return (
    <Section
      id="skills"
      number="05"
      title="Technical skills"
      intro="The tools I am using now, separated clearly from the ones I am actively learning."
      className="skills"
    >
      <Stagger className="skills__grid" amount={0.08}>
        {skills.map((group) => (
          <SkillCard group={group} key={group.id} />
        ))}
      </Stagger>

      <p className="skills__note">
        No percentages or proficiency ratings. Skills are grouped by how I use
        them today and what I am studying next.
      </p>
    </Section>
  );
}
