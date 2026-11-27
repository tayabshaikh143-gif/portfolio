import {
  FiArrowLeft,
  FiArrowUpRight,
  FiCreditCard,
  FiMap,
  FiUserCheck,
  FiUsers,
} from "react-icons/fi";
import { upmsCaseStudy } from "../data/projects";
import { Reveal } from "../motion";

const featureIcons = [FiMap, FiUsers, FiCreditCard, FiUserCheck];

export default function CaseStudy() {
  const study = upmsCaseStudy;

  return (
    <section
      className="case-study"
      id="case-study"
      aria-labelledby="case-study-title"
    >
      <div className="shell case-study__inner">
        <Reveal as="header" className="case-study__header" amount={0.15} y={20}>
          <div className="case-study__meta">
            <span>07 / Project case study</span>
            <span>UPMS</span>
          </div>
          <h2 id="case-study-title">{study.title}</h2>
          <p className="case-study__intro">{study.intro}</p>
        </Reveal>

        <div className="case-study__layout">
          <div
            className="case-study__aside"
            role="group"
            aria-label="Project facts"
          >
            <dl>
              {study.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="case-study__aside-links">
              {study.repo ? (
                <a
                  className="text-link text-link--light"
                  href={study.repo}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  View source on GitHub
                  <FiArrowUpRight aria-hidden="true" />
                </a>
              ) : null}

              <a className="text-link text-link--light" href="#projects">
                <FiArrowLeft aria-hidden="true" />
                Back to all projects
              </a>
            </div>
          </div>

          <Reveal className="case-study__content" amount={0.04} y={18}>
            <p className="case-study__status">{study.statusNote}</p>

            <div className="case-study__story">
              {study.story.map((chapter, index) => (
                <article key={chapter.title}>
                  <span className="case-study__chapter-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{chapter.title}</h3>
                    <p>{chapter.body}</p>
                  </div>
                </article>
              ))}
            </div>

            <section
              className="case-study__block"
              aria-labelledby="core-scope-title"
            >
              <h3 id="core-scope-title">Core scope</h3>
              <ul className="case-study__features">
                {study.features?.map((feature, index) => {
                  const Icon = featureIcons[index] || FiMap;
                  return (
                    <li key={feature}>
                      <span className="case-study__feature-icon">
                        <Icon aria-hidden="true" />
                      </span>
                      {feature}
                    </li>
                  );
                })}
              </ul>
            </section>

            {study.screenshots?.length ? (
              <section
                className="case-study__block"
                aria-labelledby="screenshots-title"
              >
                <h3 id="screenshots-title">Screenshots from the build</h3>
                <div className="case-study__screenshots">
                  {study.screenshots.map((shot) => (
                    <figure key={shot.src}>
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        loading="lazy"
                        decoding="async"
                      />
                      <figcaption>{shot.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            ) : null}

            <section
              className="case-study__block"
              aria-labelledby="decisions-title"
            >
              <h3 id="decisions-title">Design decisions</h3>
              <div className="case-study__decisions">
                {study.decisions.map((decision) => (
                  <article key={decision.number}>
                    <span>{decision.number}</span>
                    <h4>{decision.title}</h4>
                    <p>{decision.body}</p>
                  </article>
                ))}
              </div>
            </section>

            <div className="case-study__split">
              <section
                className="case-study__block"
                aria-labelledby="questions-title"
              >
                <h3 id="questions-title">Open questions</h3>
                <ul className="ruled-list">
                  {study.questions.map((question) => (
                    <li key={question}>{question}</li>
                  ))}
                </ul>
              </section>

              <section
                className="case-study__block"
                aria-labelledby="next-steps-title"
              >
                <h3 id="next-steps-title">Next steps</h3>
                <ol className="ruled-list ruled-list--ordered">
                  {study.nextSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </section>
            </div>

            <div className="case-study__outcome">
              <span>Outcome so far</span>
              <p>{study.outcome}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
