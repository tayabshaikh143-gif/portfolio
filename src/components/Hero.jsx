import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import FocusMap from "./FocusMap";
import { profile } from "../data/profile";
import { Entrance, MaskedLine } from "../motion";

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__inner shell">
        <div className="hero__content">
          <Entrance as="p" className="hero__hello" delay={0.04} y={8}>
            Hello, I am
          </Entrance>

          <h1 className="hero__title" id="hero-title">
            <MaskedLine delay={0.1}>Tayab</MaskedLine>
            <MaskedLine delay={0.22}>
              Shaikh<span className="hero__period">.</span>
            </MaskedLine>
          </h1>

          <Entrance
            as="p"
            className="hero__role"
            delay={0.36}
            y={10}
            duration={0.9}
          >
            <span>Software Engineering Student</span>
            <span className="hero__role-divider" aria-hidden="true" />
            <span className="hero__role-direction">Aspiring AI/ML Engineer</span>
          </Entrance>

          <Entrance
            as="p"
            className="hero__summary"
            delay={0.46}
            y={10}
            duration={0.9}
          >
            I study software engineering at the University of Sindh, Jamshoro,
            and I am working toward a career in artificial intelligence and
            machine learning. Right now, I am building strong foundations in
            programming, the web, and databases.
          </Entrance>

          <Entrance
            as="div"
            className="hero__actions"
            delay={0.56}
            y={10}
            duration={0.85}
          >
            <a className="button button--primary" href="#projects">
              Explore my work
              <FiArrowDown aria-hidden="true" />
            </a>
            <a className="button button--outline-light" href="#contact">
              Get in touch
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </Entrance>

          <Entrance
            as="p"
            className="hero__availability"
            delay={0.64}
            y={8}
            duration={0.8}
          >
            {profile.availability}
          </Entrance>

          <Entrance
            as="dl"
            className="hero__meta"
            delay={0.72}
            y={8}
            duration={0.8}
          >
            <div>
              <dt>Studying at</dt>
              <dd>University of Sindh, Jamshoro</dd>
            </div>
            <div>
              <dt>Expected graduation</dt>
              <dd>{profile.graduation}</dd>
            </div>
          </Entrance>
        </div>

        <Entrance
          className="hero__visual"
          delay={0.24}
          y={20}
          duration={1.05}
          fade={false}
        >
          <FocusMap />
        </Entrance>
      </div>
    </section>
  );
}
