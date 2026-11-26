/**
 * Project content.
 *
 * Only add claims, dates, screenshots, or links that are real. Empty externalLinks
 * arrays and missing screenshots are intentional until the work is public.
 */
export const projects = [
  {
    id: "upms",
    number: "01",
    title: "University Point Management System",
    shortTitle: "UPMS",
    type: "Academic software engineering project",
    stage: "Concept and planning",
    cover: "upms",
    summary:
      "A proposed university transport platform for organising point services, routes, vendors, and passenger ticketing in one place.",
    problem:
      "University point transport involves several connected pieces: routes, service vendors, tickets, and passenger boarding. The project explores how those pieces can work as one clear system.",
    approach:
      "The concept is organised around four planned flows: admin-managed routes, vendor applications and services, journey-based tickets or tokens, and passenger boarding management.",
    features: [
      "Admin-managed transport routes",
      "Vendor applications and service management",
      "Journey-based ticket and token system",
      "Passenger boarding management",
    ],
    stack: [],
    stackNote: "Technology choices will be documented when implementation begins.",
    links: [
      {
        label: "Read the case study",
        href: "#case-study",
        internal: true,
      },
    ],
    coverAlt:
      "Concept cover for UPMS showing a schematic route with stops and a journey ticket.",
  },
  {
    id: "portfolio",
    number: "02",
    title: "Personal Developer Portfolio",
    shortTitle: "Portfolio",
    type: "Personal web project",
    stage: "Built",
    cover: "portfolio",
    summary:
      "A responsive, accessible portfolio designed and built from scratch to present my background, skills, and direction as a software engineering student.",
    problem:
      "A portfolio needs to make a student's direction and learning stage clear without overstating experience or hiding what is still in progress.",
    approach:
      "React components and a central content layer keep the site easy to update. The design uses an editorial structure, a hand-built focus map, and plain-language copy.",
    features: [
      "Central, easy-to-edit content data",
      "Responsive layout and mobile navigation",
      "Accessible interactions and motion preferences",
    ],
    stack: ["React.js", "JavaScript", "CSS", "Vite"],
    links: [],
    note: "Source and live links will be added after publication.",
    coverImage: "/images/portfolio-preview.webp",
    coverImageWidth: 1200,
    coverImageHeight: 697,
    coverAlt:
      "Screenshot of the Tayab Shaikh portfolio homepage, showing the large name treatment and focus map.",
  },
  {
    id: "video-editing",
    number: "03",
    title: "Freelance Video Editing",
    shortTitle: "Video editing",
    type: "Creative practice",
    stage: "Ongoing",
    cover: "video",
    summary:
      "Practical work shaping digital footage into clear, considered edits. It is a different medium, but the same attention to structure and detail applies.",
    problem:
      "Audiences decide quickly whether to keep watching. Structure, pacing, and small visual decisions have to work together to hold attention.",
    approach:
      "The work is approached with a story-first mindset: establish the intent, shape the sequence, refine the pacing, and review the details.",
    features: [
      "Story-first editing",
      "Pacing and sequence structure",
      "Detail-focused review",
    ],
    stack: ["Video editing", "Digital content production"],
    links: [],
    note: "Selected work will be added when available.",
    coverAlt:
      "Abstract video editing timeline with clips, a playhead, and a simple audio waveform.",
  },
];

export const upmsCaseStudy = {
  id: "case-study",
  projectId: "upms",
  title: "A clearer way through campus transport.",
  intro:
    "UPMS began with a practical question: can the moving parts of a university transport service feel like one organised system instead of a set of disconnected tasks?",
  features: [
    "Admin-managed transport routes",
    "Vendor applications and service management",
    "Journey-based ticket and token system",
    "Passenger boarding management",
  ],
  facts: [
    { label: "Project", value: "University Point Management System" },
    { label: "Type", value: "Academic software engineering project" },
    { label: "Role", value: "Student project concept and planning" },
    { label: "Status", value: "Concept and planning" },
    { label: "Stack", value: "To be confirmed" },
  ],
  statusNote:
    "This is an early-stage academic project. The scope below describes planned functionality, not a finished or live system.",
  story: [
    {
      title: "The problem",
      body:
        "University point transport connects several different groups and workflows. Routes need to be organised, vendors need a way to offer services, passengers need clear tickets or tokens, and boarding needs a record. When those flows live apart, the system is harder to understand for everyone involved.",
    },
    {
      title: "The concept",
      body:
        "UPMS is proposed as an admin-led platform that brings routes, vendors, journeys, and boarding into one structure. Passengers would interact with a simple journey-based ticket or token, while administrators keep oversight of the network.",
    },
    {
      title: "My role",
      body:
        "I defined the project concept and planned feature set as part of my software engineering studies. My role so far has been to frame the problem, identify the main user flows, and turn those flows into a coherent scope.",
    },
  ],
  decisions: [
    {
      number: "01",
      title: "Start with the route",
      body:
        "Routes are the backbone of the service. Organising the system around routes gives vendors, tickets, and boarding a shared context.",
    },
    {
      number: "02",
      title: "Treat a ticket as a journey",
      body:
        "A journey-based ticket or token connects a passenger to a specific service movement, rather than acting as a generic purchase record.",
    },
    {
      number: "03",
      title: "Keep admin oversight visible",
      body:
        "Route management and vendor approvals are central because the system depends on a trusted coordinator keeping the network organised.",
    },
    {
      number: "04",
      title: "Make boarding a first-class step",
      body:
        "Passenger boarding is part of the product's logic, not an afterthought. It needs a clear place in the journey and in the data model.",
    },
  ],
  questions: [
    "How should a journey ticket change state from issued to boarded?",
    "Which parts of vendor management need approval, and which can be self-managed?",
    "What information does a passenger need at a boarding point, and when?",
    "How can the interface stay simple when the underlying transport network grows?",
  ],
  nextSteps: [
    "Turn the planned flows into an entity relationship diagram and user stories.",
    "Choose and document the implementation stack.",
    "Build a clickable prototype for the passenger and admin journeys.",
    "Test the main flows before presenting the first implementation.",
  ],
  outcome:
    "The concept and planned feature set are now clearly defined. The project is ready for the next stage: data modelling and implementation.",
};
