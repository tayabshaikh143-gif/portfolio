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
    id: "queueflow",
    number: "02",
    title: "QueueFlow",
    shortTitle: "QueueFlow",
    type: "Queue management web app",
    stage: "Live",
    summary:
      "A local-first queue management workspace for service counters, with token generation, live queue control, tracking, and history.",
    problem:
      "Service counters need an orderly queue, but small teams often do not have a backend or a dedicated queue system. Token numbers, waiting positions, and service history become difficult to track manually.",
    approach:
      "QueueFlow keeps the workspace in the browser with LocalStorage. It enforces one serving token at a time, recalculates positions after every action, and adds tracking, history, CSV export, and cross-tab sync without a server.",
    features: [
      "Live admin dashboard with queue statistics",
      "Token generation and queue management",
      "Token tracking and service history",
      "CSV export and LocalStorage persistence",
      "Responsive, accessible interface",
    ],
    stack: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    links: [
      {
        label: "Open live demo",
        href: "https://tayabshaikh143-gif.github.io/queueflow-smart-queue/",
      },
      {
        label: "View source on GitHub",
        href: "https://github.com/tayabshaikh143-gif/queueflow-smart-queue",
      },
    ],
    note: "No backend or account required.",
    coverImage: "/images/projects/queueflow.webp",
    coverImageWidth: 1440,
    coverImageHeight: 900,
    coverAlt:
      "QueueFlow admin dashboard showing live token counts, the now-serving board, and recent queue activity.",
  },
  {
    id: "shelfsentry",
    number: "03",
    title: "ShelfSentry",
    shortTitle: "ShelfSentry",
    type: "Inventory & expiry web app",
    stage: "Live",
    summary:
      "A local-first inventory workspace for small retailers that watches expiry dates and stock levels, and surfaces what needs attention.",
    problem:
      "Small retailers can lose money on products that expire unnoticed or run out without warning. A spreadsheet shows what is on the shelf, but not what needs action next.",
    approach:
      "ShelfSentry turns the browser into an inventory workspace. Products carry expiry dates and reorder points, automatic statuses surface risk, and a stock ledger, alerts centre, reports, and CSV/JSON exports keep the work auditable.",
    features: [
      "Expiry runway and stock-health dashboard",
      "Inventory with expiry and stock filters",
      "Expiry alerts and low-stock alerts",
      "Stock movement ledger, reports, and exports",
      "LocalStorage persistence with sample data",
    ],
    stack: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    links: [
      {
        label: "Open live demo",
        href: "https://tayabshaikh143-gif.github.io/smart-expiry-stock-alert-system/",
      },
      {
        label: "View source on GitHub",
        href: "https://github.com/tayabshaikh143-gif/smart-expiry-stock-alert-system",
      },
    ],
    note: "Inventory data stays in the browser.",
    coverImage: "/images/projects/shelfsentry.webp",
    coverImageWidth: 1430,
    coverImageHeight: 900,
    coverAlt:
      "ShelfSentry inventory dashboard with product counts, an expiry runway, and a stock-health summary.",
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
