import { FiArrowUpRight } from "react-icons/fi";
import { about } from "../data/content";
import { profile } from "../data/profile";
import { Reveal } from "../motion";
import Section from "./Section";

export default function About() {
  return (
    <Section
      id="about"
      number="02"
      title={about.title}
      intro={about.intro}
      className="about"
    >
      <Reveal className="about__layout" y={20}>
        <div className="about__copy">
          {about.paragraphs.map((paragraph, index) => (
            <p
              className={index === 0 ? "about__lead" : ""}
              key={paragraph.slice(0, 32)}
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="about__aside">
          {profile.photoPortrait ? (
            <figure className="about__portrait">
              <img
                src={profile.photoPortrait}
                alt={profile.photoPortraitAlt}
                width="1000"
                height="1094"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Tayab Shaikh / 2026</figcaption>
            </figure>
          ) : null}

          <div
            className="about__facts"
            role="group"
            aria-labelledby="about-facts-title"
          >
            <h3 className="small-heading" id="about-facts-title">
              At a glance
            </h3>

            <dl>
              {about.facts.map((fact) => (
                <div className="about__fact" key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>

      <Reveal className="about__focus" y={18} delay={0.04}>
        <div className="about__focus-heading">
          <h3 className="small-heading">How I am approaching the work</h3>
          <a className="text-link" href="#objective">
            See my career objective
            <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <ol className="about__principles">
          {about.focus.map((item) => (
            <li key={item.number}>
              <span className="about__principle-number">{item.number}</span>
              <h4>{item.title}</h4>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
