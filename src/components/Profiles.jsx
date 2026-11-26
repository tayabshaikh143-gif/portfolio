import {
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiMail,
} from "react-icons/fi";
import { profile } from "../data/profile";
import { Stagger, StaggerItem } from "../motion";
import Section from "./Section";

const profiles = [
  {
    id: "github",
    label: "GitHub",
    title: "Code and experiments",
    description:
      "Project source code, practice work, and future experiments will live here once the profile is published.",
    href: profile.socials.github,
    icon: FiGithub,
    pendingLabel: "Profile link to be added",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    title: "Professional profile",
    description:
      "A professional profile is being prepared. The verified link will appear here when it is ready.",
    href: profile.socials.linkedin,
    icon: FiLinkedin,
    pendingLabel: "Profile link to be added",
  },
  {
    id: "email",
    label: "Email",
    title: "The direct route",
    description:
      "For questions, opportunities, or a quick introduction, email is the most reliable way to reach me.",
    href: `mailto:${profile.email}`,
    icon: FiMail,
    readyLabel: "Send an email",
  },
];

export default function Profiles() {
  return (
    <Section
      id="profiles"
      number="12"
      title="GitHub & professional profiles"
      intro="Where my work and professional identity can be found. Only verified links will be published here."
      className="profiles"
      tone="tint"
    >
      <Stagger className="profiles__grid" amount={0.1}>
        {profiles.map((item) => {
          const Icon = item.icon;
          const available = Boolean(item.href);
          const content = (
            <>
              <span className="profile-card__icon" aria-hidden="true">
                <Icon />
              </span>
              <span className="profile-card__label">{item.label}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="profile-card__action">
                {available ? item.readyLabel : item.pendingLabel}
                {available ? <FiArrowUpRight aria-hidden="true" /> : null}
              </span>
            </>
          );

          return (
            <StaggerItem
              as={available ? "a" : "div"}
              className={`profile-card${
                available ? "" : " profile-card--pending"
              }`}
              href={available ? item.href : undefined}
              key={item.id}
              y={0}
              {...(available && item.href.startsWith("http")
                ? { target: "_blank", rel: "noreferrer noopener" }
                : {})}
            >
              {content}
            </StaggerItem>
          );
        })}
      </Stagger>

      <p className="profiles__note">
        For now, email is the most direct way to reach me.{" "}
        <a className="inline-link" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
      </p>
    </Section>
  );
}
