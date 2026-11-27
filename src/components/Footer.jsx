import { FiArrowUp, FiArrowUpRight } from "react-icons/fi";
import { indexNav, profile } from "../data/profile";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <div className="footer__top">
          <a className="footer-brand" href="#home">
            <span aria-hidden="true">TS</span>
            <span className="footer-brand__name">
              Tayab Shaikh<span aria-hidden="true">.</span>
            </span>
            <span className="visually-hidden">Back to home</span>
          </a>

          <p className="footer__statement">
            A software engineering student building toward a future in AI and
            machine learning.
          </p>

          <a className="button button--primary" href="#contact">
            Start a conversation
            <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <div className="footer__grid">
          <nav className="footer__index" aria-label="Footer navigation">
            <h2>Index</h2>
            <ol>
              {indexNav.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>
                    <span>{item.number}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="footer__contact">
            <h2>Reach me</h2>
            <a className="footer__email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <ul>
              {profile.socials.github ? (
                <li>
                  <a
                    href={profile.socials.github}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    GitHub
                  </a>
                </li>
              ) : (
                <li>GitHub link to be added</li>
              )}
              {profile.socials.instagram ? (
                <li>
                  <a
                    href={profile.socials.instagram}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Instagram
                  </a>
                </li>
              ) : (
                <li>Instagram link to be added</li>
              )}
            </ul>
          </div>

          <div className="footer__study">
            <h2>Study</h2>
            <p>{profile.university}</p>
            <p>{profile.department}</p>
            <p>Expected graduation, {profile.graduation}</p>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="footer__built">
            Designed and built by Tayab Shaikh. Made with React, Vite, and
            hand-written CSS.
          </p>
          <a className="footer__top-link" href="#home">
            Back to top
            <FiArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
