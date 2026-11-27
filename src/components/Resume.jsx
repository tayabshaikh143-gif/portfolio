import {
  FiArrowUpRight,
  FiDownload,
  FiFileText,
  FiMail,
} from "react-icons/fi";
import { profile } from "../data/profile";
import { Reveal } from "../motion";
import Section from "./Section";

export default function Resume() {
  return (
    <Section
      id="resume"
      number="10"
      title="Résumé"
      intro="A concise, printable overview of my education, current skills, project work, and experience."
      className="resume"
    >
      <Reveal className="resume__layout" amount={0.08} y={22}>
        <div className="resume__visual" aria-hidden="true">
          <div className="resume-sheet">
            <div className="resume-sheet__head">
              <span className="resume-sheet__name">{profile.name}</span>
              <span className="resume-sheet__role">{profile.headline}</span>
              <span className="resume-sheet__contact">{profile.email}</span>
            </div>

            <div className="resume-sheet__body">
              <div className="resume-sheet__section">
                <span className="resume-sheet__label">Education</span>
                <span className="resume-sheet__line resume-sheet__line--wide" />
                <span className="resume-sheet__line" />
              </div>
              <div className="resume-sheet__section">
                <span className="resume-sheet__label">Technical skills</span>
                <span className="resume-sheet__chips">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <div className="resume-sheet__section">
                <span className="resume-sheet__label">Projects</span>
                <span className="resume-sheet__line resume-sheet__line--wide" />
                <span className="resume-sheet__line" />
                <span className="resume-sheet__line resume-sheet__line--short" />
              </div>
              <div className="resume-sheet__section">
                <span className="resume-sheet__label">Experience</span>
                <span className="resume-sheet__line resume-sheet__line--wide" />
                <span className="resume-sheet__line" />
              </div>
            </div>

            <div className="resume-sheet__foot">
              <span>2026</span>
              <span>Curriculum vitae</span>
            </div>
          </div>
        </div>

        <div className="resume__content">
          <span className="resume__icon" aria-hidden="true">
            <FiFileText />
          </span>
          <h3>The whole picture, on one page.</h3>
          <p>
            The CV brings together my degree, technical skills, current project
            work, and freelance video editing experience. It is generated from
            the same information shown on this site, so nothing here is
            exaggerated.
          </p>

          <ul className="resume__facts">
            <li>Education at the University of Sindh, Jamshoro.</li>
            <li>Current technical skills and technologies in progress.</li>
            <li>Projects, experience, and direct contact details.</li>
          </ul>

          <div className="resume__actions">
            {profile.resume ? (
              <a
                className="button button--primary"
                href={profile.resume}
                download
              >
                Download CV
                <FiDownload aria-hidden="true" />
              </a>
            ) : null}

            {profile.resumePreview ? (
              <a
                className="button button--secondary"
                href={profile.resumePreview}
                target="_blank"
                rel="noreferrer noopener"
              >
                Preview in browser
                <FiArrowUpRight aria-hidden="true" />
              </a>
            ) : null}
          </div>

          <p className="resume__meta">
            Last updated {profile.resumeUpdated}. Need another format?{" "}
            <a className="inline-link" href={`mailto:${profile.email}`}>
              <FiMail aria-hidden="true" />
              Email me
            </a>
            .
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
