export const profile = {
  name: "Rana Alhurtumi",
  fullName: "Rana Ahmed Alhurtumi",
  role: "Full Stack Developer",
  subRole: "Junior Software Engineer",
  location: "Jeddah, Saudi Arabia",
  phone: "+966 55 824 0923",
  email: "rnaahmd240@gmail.com",
  linkedin: "https://linkedin.com/in/rana-alhurtumi",
  github: "https://github.com/rana-alhurtumi",
  about:
    "I'm an innovative, impact-driven software engineer who turns complex problems into elegant, scalable code. My work blends agile development with clean architecture, and is rooted in empathy, adaptability, and a commitment to excellence — because I believe technology should empower people and create meaningful change. I'm working toward leading initiatives that harness emerging technology for global innovation and social impact.",
};

export type ExperienceItem = {
  period: string;
  title: string;
  org: string;
  description: string;
  tags?: string[];
};

export const experience: ExperienceItem[] = [
  {
    period: "April 2026 — Present",
    title: "Technical Committee Lead",
    org: "NewTech",
    description:
      "Leading the technical committee at NewTech, directing the platform build from the ground up — owning architecture decisions, the technology stack, and delivery across the team.",
    tags: ["Leadership", "Architecture", "Platform Strategy"],
  },
  {
    period: "May 2026 — Present",
    title: "Full-Stack Developer — LLM Educational Platform",
    org: "Basmat Khabir Institute",
    description:
      "Built a complete LLM-powered educational platform for Basmat Khabir Institute end-to-end, and integrated it with Al-Markaz Al-Watani (the National Center).",
    tags: ["LLMs", "EdTech", "System Integration"],
  },
  {
    period: "2025",
    title: "Software Engineering Immersive — GA Grad",
    org: "General Assembly",
    description:
      "Completed an intensive Software Engineering Immersive, mastering full-stack development through hands-on projects, agile workflows, and collaborative coding sprints.",
    tags: ["Full-Stack", "Agile"],
  },
  {
    period: "2023",
    title: "Machine Learning Intern",
    org: "BambooGeeks",
    description:
      "Completed a remote internship applying supervised learning and data-preprocessing techniques to real-world datasets.",
    tags: ["Python", "ML", "Data Preprocessing"],
  },
];

export type EducationItem = {
  period: string;
  title: string;
  org: string;
  location: string;
};

export const education: EducationItem[] = [
  {
    period: "Completed 2025",
    title: "Software Development using Python",
    org: "General Assembly (SDA Academy)",
    location: "Online",
  },
  {
    period: "Graduated 2024",
    title: "B.Sc. in Computer Science",
    org: "Umm Al-Qura University",
    location: "Makkah, Saudi Arabia",
  },
];

export const skills = {
  languages: ["Python", "JavaScript", "TypeScript", "HTML5", "CSS3", "SQL"],
  frameworks: [
    "Django",
    "Django REST Framework",
    "Tailwind CSS",
    "React",
    "Next.js",
    "Node.js",
  ],
  databases: ["PostgreSQL", "MySQL", "SQLite"],
  tools: ["Git", "Docker", "VS Code"],
  soft: ["Problem-Solving", "Communication", "Team Collaboration", "Time Management"],
  spoken: ["Arabic", "English", "Italian", "Russian"],
};

export type ProjectItem = {
  period: string;
  title: string;
  type: string;
  description: string;
  links: { label: string; href: string }[];
};

export const projects: ProjectItem[] = [
  {
    period: "Nov 2025",
    title: "SmartMargin",
    type: "Solo Project",
    description:
      "A responsive web app that helps small-business owners calculate profit margins and visualize cost breakdowns in real time.",
    links: [
      { label: "Frontend", href: "https://github.com/" },
      { label: "Backend", href: "https://github.com/" },
    ],
  },
  {
    period: "Sep 2025",
    title: "Banking System",
    type: "Solo Project",
    description:
      "A terminal-based banking application built in Python using OOP, file handling, and exception handling.",
    links: [{ label: "Repo", href: "https://github.com/" }],
  },
  {
    period: "Jun 2024",
    title: "AfaqApp",
    type: "Group Project",
    description:
      "A mobile app connecting users with volunteer opportunities and training programs across Saudi Arabia, built with Flutter and Dart.",
    links: [{ label: "Repo", href: "https://github.com/" }],
  },
];
