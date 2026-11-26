import Reveal from "../motion/Reveal";

export default function Section({
  id,
  number,
  title,
  intro,
  tone = "paper",
  className = "",
  headerAside,
  children,
}) {
  return (
    <section
      className={`section section--${tone}${className ? ` ${className}` : ""}`}
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="shell section__grid">
        <div className="section__rail" aria-hidden="true">
          <span className="section__number">{number}</span>
          <span className="section__line" />
        </div>

        <div className="section__content">
          <Reveal as="header" className="section__head" amount={0.2}>
            <div className="section__head-main">
              <h2 className="section__title" id={`${id}-title`}>
                {title}
              </h2>
              {intro ? <p className="section__intro">{intro}</p> : null}
            </div>
            {headerAside ? (
              <div className="section__head-aside">{headerAside}</div>
            ) : null}
          </Reveal>

          {children}
        </div>
      </div>
    </section>
  );
}
