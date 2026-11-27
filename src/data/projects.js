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
    stage: "In development",
    cover: "upms",
    summary:
      "A university transport platform for organising point services, routes, vendors, and passenger ticketing in one place.",
    problem:
      "University point transport involves several connected pieces: routes, service vendors, tickets, and passenger boarding. The project explores how those pieces can work as one clear system.",
    approach:
      "The system is organised around four core flows: admin-managed routes, vendor applications and services, journey-based tickets or tokens, and passenger boarding management.",
    features: [
      "Admin-managed transport routes",
      "Vendor applications and service management",
      "Journey-based ticket and token system",
      "Passenger boarding management",
    ],
    stack: ["React", "ASP.NET Core", "EF Core", "SQL Server"],
    links: [
      {
        label: "Read the case study",
        href: "#case-study",
        internal: true,
      },
      {
        label: "View source on GitHub",
        href: "https://github.com/tayabshaikh143-gif/UPMS",
      },
    ],
    coverAlt:
      "System overview cover for UPMS showing a schematic route with stops and a journey ticket.",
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
    links: [
      {
        label: "View source on GitHub",
        href: "https://github.com/tayabshaikh143-gif/portfolio",
      },
    ],
    note: "Live preview will be added after deployment.",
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
  repo: "https://github.com/tayabshaikh143-gif/UPMS",
  title: "A clearer way through campus transport.",
  intro:
    "UPMS began with a practical question: can the moving parts of a university transport service feel like one organised system instead of a set of disconnected tasks?",
  features: [
    "Admin-managed transport routes",
    "Vendor applications and service management",
    "Journey-based ticket and token system",
    "Passenger boarding management",
  ],
  screenshots: [
    {
      src: "/images/upms/dashboard.webp",
      alt: "UPMS admin dashboard with counts for routes, stops, buses, vendors, trips, and bookings above an upcoming trips table.",
      caption: "Admin dashboard — the whole transport network at a glance.",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/upms/book-trip.webp",
      alt: "UPMS passenger booking page showing available trips with fares, departure times, seat availability, and Book a seat actions.",
      caption: "Passenger booking — choose a trip and reserve a seat.",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/upms/boarding-console.webp",
      alt: "UPMS staff boarding console with trip selection, an offline ticket form, and passenger boarding statuses.",
      caption: "Staff boarding console — check-ins and offline cash tickets.",
      width: 1440,
      height: 939,
    },
    {
      src: "/images/upms/ticket-receipt.webp",
      alt: "UPMS e-ticket receipt showing a booking reference, passenger, journey, departure, payment status, and total fare.",
      caption: "E-ticket receipt — a confirmed journey record.",
      width: 1440,
      height: 900,
    },
  ],
  facts: [
    { label: "Project", value: "University Point Management System" },
    { label: "Type", value: "Academic software engineering project" },
    {
      label: "Role",
      value: "Student project concept, planning, and implementation",
    },
    { label: "Status", value: "In development" },
    { label: "Stack", value: "React, ASP.NET Core, EF Core, SQL Server" },
  ],
  statusNote:
    "This is an active academic project. The repository contains the requirements, diagrams, and first implementation slices; the wider scope described below is still being built.",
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
        "I defined the project concept and planned feature set as part of my software engineering studies, and I am now implementing it. My role covers framing the problem, mapping the user flows, and turning them into the specification, data model, and working application.",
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
    "Finish the booking and capacity flows in the API and web client.",
    "Complete the remaining use case descriptions and schema documentation.",
    "Build the admin and vendor journeys once the core passenger flow is stable.",
    "Test the main journeys before the first full release.",
  ],
  outcome:
    "The requirements, diagrams, data model, and first implementation slices are in place. The project is now in active development, with the repository open for review.",
};
