/**
 * Page copy and factual content.
 *
 * Nothing here is embellished beyond the information Tayab supplied. Empty
 * facts are marked as forthcoming instead of guessed.
 */
import { profile } from "./profile";

export const about = {
  title: "A software engineer in the making.",
  intro:
    "I am learning how to turn ideas into software that works, while keeping one eye on where technology is going next.",
  paragraphs: [
    "I am Tayab Shaikh, a Software Engineering student at the University of Sindh, Jamshoro. I am interested in building practical software and understanding the technologies shaping how we work and live.",
    "My technical interests sit across web development, software engineering, and artificial intelligence and machine learning. I am strengthening my programming foundations and learning how modern applications are designed, built, and maintained.",
    "Alongside my studies, I work as a freelance video editor. That experience has sharpened my creativity, attention to detail, and understanding of digital content production.",
    "My long-term goal is to become a capable software engineer with deep AI and machine learning expertise, building technology that is useful in the real world.",
  ],
  facts: [
    {
      label: "Technical interests",
      value: "Web development, software engineering, AI and machine learning",
    },
    {
      label: "Career direction",
      value: "AI and machine learning, built on strong software engineering foundations",
    },
    {
      label: "Personal strengths",
      value: "Creativity, attention to detail, and a steady learning mindset",
    },
    {
      label: "Motivation",
      value: "To understand how things work and build solutions with a purpose",
    },
    {
      label: "Beyond the code",
      value: "Freelance video editing and digital content production",
    },
  ],
  focus: [
    {
      number: "01",
      title: "Practical foundations",
      body: "Build fluency in programming, the web, and relational databases through deliberate practice.",
    },
    {
      number: "02",
      title: "Clear thinking",
      body: "Learn to break a problem into smaller, understandable parts before choosing a solution.",
    },
    {
      number: "03",
      title: "Useful outcomes",
      body: "Measure progress by whether the work solves a real problem well, not by the number of tools used.",
    },
  ],
};

export const objective = {
  title: "The work ahead.",
  statement:
    "My goal is to become a thoughtful software engineer with deep expertise in artificial intelligence and machine learning.",
  body:
    "I am at the beginning of that path. The next step is to keep building strong engineering foundations, create practical projects, and learn from people who do the work well. I want to apply AI and machine learning to real problems in a responsible, useful way.",
  pillars: [
    {
      label: "Near term",
      title: "Build the foundation",
      body: "Strengthen my skills in web development, programming, and database design through coursework and hands-on practice.",
    },
    {
      label: "Core direction",
      title: "Move toward AI/ML",
      body: "Develop a deeper understanding of artificial intelligence and machine learning as my long-term technical specialization.",
    },
    {
      label: "Long term",
      title: "Make technology useful",
      body: "Work on software that solves practical problems and creates a clear, positive outcome for the people who use it.",
    },
  ],
};

export const education = {
  institution: profile.university,
  department: profile.department,
  degree: profile.degree,
  graduation: profile.graduation,
  overview:
    "My studies give me a structured grounding in software engineering while I build additional practical skills through independent projects.",
  highlights: [
    "Pursuing a Software Engineering degree at the University of Sindh, Jamshoro.",
    "Building working knowledge of programming, web development, and relational databases.",
    "Exploring AI and machine learning as a long-term area of specialization.",
  ],
  note: "Semester and admission details will be added when confirmed.",
};

export const skills = [
  {
    id: "frontend",
    title: "Programming & frontend",
    kicker: "Working with",
    description:
      "The languages and tools I use to structure pages, build interfaces, and practice core programming ideas.",
    items: [
      { name: "JavaScript", icon: "javascript", tone: "neutral" },
      { name: "HTML", icon: "html", tone: "neutral" },
      { name: "CSS", icon: "css", tone: "neutral" },
      { name: "React.js", icon: "react", tone: "accent" },
    ],
  },
  {
    id: "database",
    title: "Database",
    kicker: "Working with",
    description:
      "Building an understanding of relational data, structured queries, and the design decisions behind them.",
    items: [{ name: "MySQL", icon: "mysql", tone: "neutral" }],
  },
  {
    id: "learning",
    title: "Currently learning",
    kicker: "Studying now",
    description:
      "Technologies I am actively learning. I am not presenting these as established skills yet; this is where the work is going next.",
    items: [
      { name: "Node.js", icon: "node", tone: "learning" },
      { name: "Express.js", icon: "express", tone: "learning" },
      { name: "Python", icon: "python", tone: "learning" },
    ],
  },
];

export const experience = [
  {
    number: "01",
    role: "Freelance Video Editor",
    type: "Professional experience",
    period: "Freelance",
    body:
      "Working on digital video content and developing a practical understanding of pacing, structure, and the small details that shape a finished piece.",
    points: [
      "Approach editing with a focus on clarity, rhythm, and the intended audience.",
      "Strengthened creative judgement and attention to detail through hands-on work.",
      "Built a working understanding of digital content production.",
    ],
  },
  {
    number: "02",
    role: "Software Engineering Student",
    type: "Academic experience",
    period: "Ongoing",
    body:
      "Developing a software engineering foundation through university study and independent practice in programming and web development.",
    points: [
      "Learning core programming and web development concepts.",
      "Building familiarity with relational databases and structured data.",
      "Exploring a long-term direction in artificial intelligence and machine learning.",
    ],
  },
];

export const certifications = {
  intro:
    "A record of completed learning. Nothing is listed here until a course or credential has actually been completed.",
  status: "No external certifications listed yet.",
  current: [
    "University coursework in Software Engineering at the University of Sindh, Jamshoro.",
    "Self-directed practice with JavaScript, React.js, HTML, CSS, and MySQL.",
    "Currently learning Node.js, Express.js, and Python.",
  ],
  note:
    "Completed courses, workshops, and verifiable certificates will be added here as they are finished.",
};

export const achievements = {
  intro:
    "An honest record of milestones, awards, and recognitions. No claim has been invented for this page.",
  status: "No awards or formal achievements listed yet.",
  body:
    "Right now, my focus is on building the foundations, completing my degree, and publishing real work. This space is reserved for milestones that can be verified when they happen.",
  next: [
    "Build and publish the University Point Management System.",
    "Complete relevant professional courses when the right ones are available.",
    "Continue developing a strong base for AI and machine learning.",
  ],
};

export const workingPrinciples = [
  {
    title: "Learn in layers",
    body: "Understand the fundamentals before reaching for a framework or an advanced technique.",
  },
  {
    title: "Make it real",
    body: "Prefer a working project and a clear explanation over a collection of unfinished ideas.",
  },
  {
    title: "Sweat the details",
    body: "Good work is not only functional; it is readable, consistent, and considered from the user's side.",
  },
];
