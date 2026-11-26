import { FiArrowUpRight } from "react-icons/fi";
import { projects } from "../data/projects";
import { Reveal, Stagger, StaggerItem } from "../motion";
import ProjectCover from "./ProjectCover";
import Section from "./Section";

function ProjectMeta({ project }) {
  return (
    <div className="project__meta">
      <span className="project__number">{project.number}</span>
      <span className="project__type">{project.type}</span>
      <span className="status-tag">{project.stage}</span>
    </div>
  );
}

function ProjectLinks({ project }) {
  return (
    <div className="project__footer">
      <div className="project__links">
        {project.links?.map((link) => (
          <a
            className="text-link"
            href={link.href}
            key={link.label}
            {...(link.internal
              ? {}
              : { target: "_blank", rel: "noreferrer noopener" })}
          >
            {link.label}
            <FiArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </div>
      {project.note ? <p className="project__note">{project.note}</p> : null}
    </div>
  );
}

function ProjectStack({ project }) {
  if (project.stack?.length) {
    return (
      <ul className="tag-list" aria-label={`${project.title} technologies`}>
        {project.stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }

  return <p className="project__stack-note">{project.stackNote}</p>;
}

function FeaturedProject({ project }) {
  return (
    <Reveal
      as="article"
      className="project project--featured"
      amount={0.08}
      y={24}
    >
      <ProjectCover
        type={project.cover}
        alt={project.coverAlt}
        image={project.coverImage}
        imageWidth={project.coverImageWidth}
        imageHeight={project.coverImageHeight}
      />

      <div className="project__body">
        <ProjectMeta project={project} />
        <h3 className="project__title">{project.title}</h3>
        <p className="project__summary">{project.summary}</p>

        <div className="project__notes">
          <div>
            <h4>Problem</h4>
            <p>{project.problem}</p>
          </div>
          <div>
            <h4>Approach</h4>
            <p>{project.approach}</p>
          </div>
        </div>

        <div className="project__scope">
          <h4>Planned scope</h4>
          <ul>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>

        <ProjectStack project={project} />
        <ProjectLinks project={project} />
      </div>
    </Reveal>
  );
}

function ProjectCard({ project }) {
  return (
    <StaggerItem as="article" className="project project--card">
      <ProjectCover
        type={project.cover}
        alt={project.coverAlt}
        image={project.coverImage}
        imageWidth={project.coverImageWidth}
        imageHeight={project.coverImageHeight}
      />

      <div className="project__body">
        <ProjectMeta project={project} />
        <h3 className="project__title">{project.title}</h3>
        <p className="project__summary">{project.summary}</p>

        <dl className="project__line-details">
          <div>
            <dt>Problem</dt>
            <dd>{project.problem}</dd>
          </div>
          <div>
            <dt>Approach</dt>
            <dd>{project.approach}</dd>
          </div>
        </dl>

        <ProjectStack project={project} />
        <ProjectLinks project={project} />
      </div>
    </StaggerItem>
  );
}

export default function Projects() {
  const [featuredProject, ...secondaryProjects] = projects;

  return (
    <Section
      id="projects"
      number="06"
      title="Selected projects"
      intro="A set of work that shows the direction I am building toward: practical software, honest scope, and room to grow."
      className="projects"
      tone="tint"
    >
      <div className="projects__list">
        <FeaturedProject project={featuredProject} />

        <Stagger className="projects__grid" amount={0.08}>
          {secondaryProjects.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
