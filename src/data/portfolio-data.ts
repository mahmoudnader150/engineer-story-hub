import type { IconName } from "@/lib/icon-paths";

export const RESUME_URL =
  "https://drive.google.com/file/d/1Q1S7iQ05Mw2UocZxHSVbuLeIS27F9xCm/view?usp=sharing";
export const CONTACT_EMAIL = "mahnader222@gmail.com";
export const GITHUB_URL = "https://github.com/mahmoudnader150";

/* ---------- Hero ---------- */

/** Lines the hero terminal types out, in order. */
export const heroLines = [
  "engineering full-stack systems",
  "building RAG pipelines & MCP servers",
  "solving algorithmic problems in C++",
  "shipping cross-platform apps with Flutter",
];

export const heroMetrics = [
  { value: "IBM Egypt", label: "11/2025 — Present" },
  { value: "3x ECPC", label: "Competitive Programmer" },
  { value: "3.34 / 4.0", label: "Cairo Univ. B.Sc. CS & AI", highlight: true },
];

export const activeFocus = [
  { label: "Enterprise Stack", value: "React · Spring · Node" },
  { label: "AI Engineering", value: "Claude · RAG · MCP" },
  { label: "Mobile & UI", value: "Flutter · Tailwind" },
  { label: "Certification", value: "AI w/ Claude Dev", highlight: true },
];

/* ---------- Info ---------- */

export const profileFacts = [
  { term: "Education", details: "B.Sc. Computer & AI" },
  { term: "University", details: "Cairo Univ. (2020–2024)" },
  { term: "GPA", details: "3.34 / 4.00" },
  { term: "Languages", details: "Arabic · English · German" },
];

export interface Experience {
  title: string;
  company: string;
  period: string;
  current?: boolean;
  points: string[];
  tags: string[];
}

export const experiences: Experience[] = [
  {
    title: "Software Engineer (Fullstack Developer) @ IBM",
    company: "IBM · Egypt",
    period: "11/2025 — Present",
    current: true,
    points: [],
    tags: ["Full-Stack", "AI Engineering", "Enterprise Systems"],
  },
  {
    title: "Flutter Developer @ GDSC Cairo University",
    company: "Google Developer Student Clubs · Egypt",
    period: "01/2024 — 06/2024",
    points: [
      "Taught Flutter mobile development to university students through hands-on workshops, coding sessions, and 1-on-1 mentoring.",
    ],
    tags: ["Flutter", "Dart", "Firebase"],
  },
  {
    title: "Fullstack Developer Trainee @ ITI",
    company: "Information Technology Institute · Egypt",
    period: "07/2023 — 08/2024",
    points: [
      "Built full-stack web applications and an E-Commerce platform using Python, Django, PostgreSQL, JavaScript, and Tailwind CSS.",
    ],
    tags: ["Python / Django", "PostgreSQL", "Tailwind CSS"],
  },
  {
    title: "Competitive Programmer @ ECPC",
    company: "Egyptian Collegiate Programming Contest · Egypt",
    period: "2021 — 2024",
    points: [
      "Participated in ECPC for three consecutive years, solving complex algorithmic and data-structure challenges in team contests.",
    ],
    tags: ["C++", "Algorithms", "Data Structures"],
  },
];

/* ---------- Skills ---------- */

export type SkillDomain = "fullstack" | "ai" | "tools";

export const skillFilters: { id: SkillDomain | "all"; label: string; icon: IconName }[] = [
  { id: "all", label: "All", icon: "grid_view" },
  { id: "fullstack", label: "Full-Stack & Mobile", icon: "code" },
  { id: "ai", label: "AI & ML", icon: "neurology" },
  { id: "tools", label: "Tools & Databases", icon: "terminal" },
];

export interface SkillGroup {
  title: string;
  domain: SkillDomain;
  icon: IconName;
  level: number;
  description: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    domain: "fullstack",
    icon: "data_object",
    level: 95,
    description:
      "Strong competitive programming and systems foundation across compiled, JVM, and scripting languages.",
    items: ["C / C++", "Java", "Python", "TypeScript / JS", "Dart", "Kotlin", "PHP"],
  },
  {
    title: "Frontend & Mobile",
    domain: "fullstack",
    icon: "web",
    level: 94,
    description:
      "Responsive web applications and cross-platform mobile experiences crafted from Figma specs.",
    items: ["React.js", "Flutter", "Tailwind CSS", "HTML / CSS", "Figma"],
  },
  {
    title: "Backend Development",
    domain: "fullstack",
    icon: "dns",
    level: 92,
    description:
      "Scalable RESTful APIs, authentication, and enterprise services across Node, Python, and Java.",
    items: ["Node.js", "Django / Flask", "Java Spring Boot", "Firebase", "RESTful APIs"],
  },
  {
    title: "AI with Claude & Agents",
    domain: "ai",
    icon: "neurology",
    level: 94,
    description:
      "Certified Claude developer building RAG pipelines, MCP servers, tool-use agents, and cached workflows.",
    items: ["Claude Developer", "RAG", "MCP", "Agentic Workflows", "Tool Design"],
  },
  {
    title: "Prompting & ML Foundations",
    domain: "ai",
    icon: "memory",
    level: 90,
    description:
      "Deterministic structured outputs, context window optimization, prompt caching, and core ML math.",
    items: [
      "Prompt Engineering",
      "Structured Output",
      "Context Windows",
      "Prompt Caching",
      "Claude Code",
      "ML & Linear Algebra",
    ],
  },
  {
    title: "Cloud, DevOps & DBs",
    domain: "tools",
    icon: "cloud_done",
    level: 91,
    description:
      "Containerized deployments with Docker & Kubernetes alongside relational/NoSQL databases and Linux tooling.",
    items: ["Docker", "Kubernetes", "Git / GitHub", "PostgreSQL", "MongoDB", "SQL", "Postman", "Linux"],
  },
];

/* ---------- Work ---------- */

export type ProjectDomain = "web" | "ai" | "mobile" | "python";

export const projectFilters: { id: ProjectDomain | "all"; label: string; icon: IconName }[] = [
  { id: "all", label: "All", icon: "apps" },
  { id: "web", label: "Full-Stack & Web", icon: "deployed_code" },
  { id: "ai", label: "AI & Agents", icon: "psychology" },
  { id: "mobile", label: "Mobile & Flutter", icon: "smartphone" },
  { id: "python", label: "Python & Systems", icon: "terminal" },
];

export interface Project {
  title: string;
  /** featured: large home card. archive: small home card. other: /projects page only. */
  tier: "featured" | "archive" | "other";
  domains: ProjectDomain[];
  eyebrow: string;
  /** Short card copy; the details dialog shows the full description. */
  summary?: string;
  description: string;
  tags?: string[];
  /** Footer text on the card when there is no live demo */
  note?: string;
  repos: { label: string; url: string }[];
  liveLink?: string;
}

export const projects: Project[] = [
  {
    title: "Mindboard",
    tier: "featured",
    domains: ["web"],
    eyebrow: "Web App · Real-Time Collaboration",
    summary: "Planner built from shared workspaces: boards of to-dos, notes, reminders, calendars, and files, with live sync, comments, friends, and communities.",
    description: "A planner built from workspaces. Each workspace is a board of cards: to-dos, notes, reminders, a calendar, a stopwatch, and a viewer for PDF, Excel, Word, image, video and text files. Boards sync live between people, with comments, notifications, online status, friends, and public or private communities.",
    tags: ["Next.js", "TypeScript", "Supabase", "Stripe"],
    // The repository is private, so there is no source link to show.
    repos: [],
    liveLink: "https://mindboard-lake.vercel.app/",
  },
  {
    title: "VolunHero",
    tier: "featured",
    domains: ["mobile", "ai"],
    eyebrow: "Graduation Project · Mobile & AI",
    summary: "Social media mobile application connecting volunteers with people in need, featuring real-time roadblock detection for visually impaired users and live video calls.",
    description: "A revolutionary social media mobile application connecting volunteers and those in need, featuring roadblock detection for the visually impaired and seamless video calls.",
    tags: ["Flutter", "Computer Vision", "Video Calls"],
    note: "Cairo Univ. Grad Project",
    repos: [{ label: "Source code", url: "https://github.com/mahmoudnader150/VolunHero-Frontend.git" }],
  },
  {
    title: "Chess Game Reviewer",
    tier: "featured",
    domains: ["web", "ai"],
    eyebrow: "Web App · Stockfish & AI Coach",
    summary: "Browser-based Stockfish engine reviewer for Chess.com & Lichess games with move classification, accuracy scores, evaluation bar, and interactive AI coach.",
    description: "A chess.com-style game review for Chess.com and Lichess games that runs entirely in the browser. Stockfish analyzes every move, classifying it from Brilliant to Blunder, with accuracy scores, an evaluation bar and a coach explaining the best move.",
    tags: ["React", "Stockfish", "Chess.com / Lichess"],
    repos: [{ label: "Source code", url: "https://github.com/mahmoudnader150/chess_game_reviewer" }],
    liveLink: "https://chessgamereviewer.vercel.app",
  },
  {
    title: "Connect 4 AI Agent",
    tier: "featured",
    domains: ["ai", "python"],
    eyebrow: "AI · Adversarial Search",
    summary: "Intelligent Connect 4 opponent powered by Minimax search with Alpha-Beta Pruning for fast, optimal move selection against human players.",
    description: "This project implements an AI for the classic Connect 4 game using the Minimax algorithm with Alpha-Beta Pruning to optimize its decision-making process.",
    tags: ["Python", "Minimax", "Alpha-Beta Pruning"],
    note: "Game Theory Engine",
    repos: [{ label: "Source code", url: "https://github.com/mahmoudnader150/AI_Project-Connect-4-.git" }],
  },
  {
    title: "Chess Game Desktop",
    tier: "archive",
    domains: ["python"],
    eyebrow: "Python · Game Dev",
    summary: "Full rules, themes & audio",
    description: "Chess game for desktop built with Python. It contains all chess rules and enhances gameplay with themes, colors, and sounds.",
    tags: ["Python"],
    repos: [{ label: "Source code", url: "https://github.com/mahmoudnader150/Chess-Game.git" }],
  },
  {
    title: "Music App",
    tier: "archive",
    domains: ["mobile"],
    eyebrow: "Flutter · Bloc",
    summary: "Local audio & playlist state",
    description: "This app handles the logic of most music apps using bloc provider and cubit like adding and removing music from favorites and creating new playlists.",
    tags: ["Flutter", "Bloc"],
    repos: [{ label: "Source code", url: "https://github.com/mahmoudnader150/music_app.git" }],
  },
  {
    title: "E-Commerce Platform",
    tier: "archive",
    domains: ["web", "python"],
    eyebrow: "Django · Full-Stack",
    summary: "Cart, auth & checkout flow",
    description: "Shopping app that allows users to manage products, add them to cart, remove them, and also view them with a simple chatting system.",
    tags: ["Python", "Django"],
    repos: [{ label: "Source code", url: "https://github.com/mahmoudnader150/Online-MarketPlace-using-Django.git" }],
  },
  {
    title: "Habit Tracker & Notes",
    tier: "archive",
    domains: ["mobile"],
    eyebrow: "Flutter · Productivity",
    summary: "GitHub-style activity heatmap",
    description: "The Simple Habit Tracker App is a mobile application built with Flutter that helps users track their habits and visualize their progress using a heat map. A mobile application that allows users to manage their notes with priority using colors, pin for easy access, or archive less important notes.",
    tags: ["Flutter"],
    repos: [
      { label: "Habit Tracker", url: "https://github.com/mahmoudnader150/habit_tracker.git" },
      { label: "Notes App", url: "https://github.com/mahmoudnader150/notes_app.git" },
    ],
  },
  {
    title: "Tic Tac Toe game",
    tier: "other",
    domains: ["mobile"],
    eyebrow: "Mobile Game",
    description: "A simple tic tac toe mobile game for two players. They just enter their names and start playing and enjoying the game.",
    repos: [{ label: "Source code", url: "https://github.com/mahmoudnader150/tic_tac_toe_game.git" }],
  },
  {
    title: "Task Manager",
    tier: "other",
    domains: ["web"],
    eyebrow: "Web Application",
    description: "This is a simple Todo application built to help manage your tasks efficiently. The app allows you to add, edit, delete, and sort tasks.",
    repos: [{ label: "Source code", url: "https://github.com/mahmoudnader150/Todo-Application.git" }],
  },
  {
    title: "Gauss Jaccobi calculator",
    tier: "other",
    domains: ["python"],
    eyebrow: "Software & Mathematics",
    description: "Gauss Jacobi Calculator solves equations with three and four different variables. The calculator was developed using Python.",
    repos: [{ label: "Source code", url: "https://github.com/mahmoudnader150/Gauss-Jaccobi.git" }],
  },
  {
    title: "Student Affairs website",
    tier: "other",
    domains: ["web", "python"],
    eyebrow: "Web Application",
    description: "Simple web application that manages students and courses, developed with HTML, CSS, JavaScript, and Django.",
    repos: [{ label: "Source code", url: "https://github.com/mahmoudnader150/Student_Affairs_Website.git" }],
  },
  {
    title: "Producer and Consumer Threads",
    tier: "other",
    domains: ["python"],
    eyebrow: "OS & Software engineering",
    description: "Producer and Consumer problem about threading in Java, printing prime numbers at some N in a file.",
    repos: [{ label: "Source code", url: "https://github.com/mahmoudnader150/Producer-and-Consumer-Threads-in-JAVA-.git" }],
  },
  {
    title: "Garage system",
    tier: "other",
    domains: ["python"],
    eyebrow: "Software engineering",
    description: "A simple garage parking system built using Java by applying best-fit and first-in-first-out approaches.",
    repos: [{ label: "Source code", url: "https://github.com/mahmoudnader150/Garage-system.git" }],
  },
  {
    title: "Library system",
    tier: "other",
    domains: ["python"],
    eyebrow: "Database & Software engineering",
    description: "A desktop library system that manages authors and books by running different queries on a relational database.",
    repos: [{ label: "Source code", url: "https://github.com/mahmoudnader150/Library-System.git" }],
  },
  {
    title: "Student Management system",
    tier: "other",
    domains: ["web"],
    eyebrow: "API",
    description: "API system that manages students and courses and allows sorting.",
    repos: [{ label: "Source code", url: "https://github.com/mahmoudnader150/sudentManagmentSystem.git" }],
  },
  {
    title: "Fawry clone",
    tier: "other",
    domains: ["web"],
    eyebrow: "API",
    description: "The project includes customer account management, calculating service costs with fees and discounts, making payments, requesting refunds, and admin tasks.",
    repos: [{ label: "Source code", url: "https://github.com/mahmoudnader150/Project_Advanced_software.git" }],
  },
];

/* ---------- Contact ---------- */

export const profiles: { label: string; handle: string; url: string; icon: IconName; tone: "primary" | "sky" }[] = [
  { label: "GitHub", handle: "@mahmoudnader150", url: GITHUB_URL, icon: "code_blocks", tone: "primary" },
  {
    label: "LinkedIn",
    handle: "Mahmoud Nader",
    url: "https://www.linkedin.com/in/mahmoud-nader-112483228/",
    icon: "work",
    tone: "sky",
  },
  {
    label: "Codeforces",
    handle: "_Nader",
    url: "https://codeforces.com/profile/_Nader",
    icon: "trophy",
    tone: "primary",
  },
  { label: "Resume / CV", handle: "Google Drive ↗", url: RESUME_URL, icon: "description", tone: "sky" },
];
