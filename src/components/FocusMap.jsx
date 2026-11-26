import { profile } from "../data/profile";

const focusNodes = [
  {
    className: "focus-node--web",
    label: "Web",
    detail: "HTML, CSS, React",
    href: "#skills",
  },
  {
    className: "focus-node--software",
    label: "Software",
    detail: "Engineering",
    href: "#education",
  },
  {
    className: "focus-node--ai",
    label: "AI / ML",
    detail: "Long-term direction",
    href: "#objective",
  },
  {
    className: "focus-node--creative",
    label: "Creative",
    detail: "Video editing",
    href: "#experience",
  },
];

export default function FocusMap() {
  return (
    <figure className="focus-map">
      <div className="focus-map__head">
        <span className="focus-map__title">Focus map</span>
        <span className="focus-map__edition">Portfolio / 2026</span>
      </div>

      <div className="focus-map__plot">
        <div className="focus-map__axis focus-map__axis--x" aria-hidden="true" />
        <div className="focus-map__axis focus-map__axis--y" aria-hidden="true" />
        <div
          className="focus-map__ring focus-map__ring--inner"
          aria-hidden="true"
        />
        <div
          className="focus-map__ring focus-map__ring--outer"
          aria-hidden="true"
        />

        <div className="focus-map__core">
          {profile.photo ? (
            <img
              className="focus-map__photo"
              src={profile.photo}
              alt={profile.photoAlt}
            />
          ) : (
            <span className="focus-map__monogram" aria-hidden="true">
              {profile.initials}
            </span>
          )}
          <span className="focus-map__core-role">Software engineering</span>
        </div>

        {focusNodes.map((node) => (
          <a
            className={`focus-node ${node.className}`}
            href={node.href}
            key={node.label}
          >
            <span className="focus-node__label">{node.label}</span>
            <span className="focus-node__detail">{node.detail}</span>
          </a>
        ))}
      </div>

      <figcaption className="focus-map__caption">
        A focus map connecting Tayab's software engineering studies to web
        development, AI and machine learning, and creative practice.
      </figcaption>

      <div className="focus-map__footer">
        <div>
          <span>Direction</span>
          <strong>AI + machine learning</strong>
        </div>
        <div>
          <span>Expected graduation</span>
          <strong>{profile.graduation}</strong>
        </div>
      </div>
    </figure>
  );
}
