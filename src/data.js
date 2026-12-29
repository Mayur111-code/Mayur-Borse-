import {
  FaPython,
  FaAws,
  FaLinkedinIn,
  FaTwitter,
  FaEnvelope,
} from "react-icons/fa";
import { BsGithub, BsGit, BsDatabaseFill } from "react-icons/bs";
import { AiOutlineApi, AiOutlineCloud } from "react-icons/ai";
import {
  BiLogoPostgresql,
  BiLogoFirebase,
  BiLogoFigma,
  BiLogoMongodb,
  BiLogoJavascript,
  BiLogoCss3,
  BiLogoHtml5,
  BiLogoBootstrap,
  BiLogoReact,
  BiLogoNodejs,
} from "react-icons/bi";
import {
  SiExpress,
  SiNextdotjs,
  SiTypescript,
  SiVercel,
  SiNetlify,
  SiPostman,
  SiMysql,
  SiGooglecloud,
  SiCloudinary,
} from "react-icons/si";
import { TbBrandOpenai, TbApi } from "react-icons/tb";

/* ------------------------------------------------------------------ */
/*  Identity & links (verified)                                        */
/* ------------------------------------------------------------------ */

export const IDENTITY = {
  name: "Mayur Borse",
  firstName: "Mayur",
  role: "Full-Stack Developer & Founder",
  company: "SSS Grow Tech",
  location: "Pune, India",
  email: "mayurborse7440@gmail.com",
  phone: "7028507985",
  github: "https://github.com/Mayur111-code",
  linkedin: "https://www.linkedin.com/in/mayur-borse-88b802367/",
  twitter: "https://twitter.com/mayurborse",
  resumePath: "assets/resume.pdf",
  avatar: "assets/about-me.jpg",
};

export const EMAIL = IDENTITY.email;
export const PHONE = IDENTITY.phone;
export const RESUME_PATH = IDENTITY.resumePath;

export const NAV_SECTIONS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "projects", label: "Work" },
  { id: "contact", label: "Contact" },
];

export const SOCIALS = [
  { label: "GitHub", url: IDENTITY.github, icon: BsGithub },
  { label: "LinkedIn", url: IDENTITY.linkedin, icon: FaLinkedinIn },
  { label: "Twitter", url: IDENTITY.twitter, icon: FaTwitter },
  { label: "Email", url: `mailto:${IDENTITY.email}`, icon: FaEnvelope },
];

/* ------------------------------------------------------------------ */
/*  Skills — six groups, verified against real project stacks          */
/* ------------------------------------------------------------------ */

export const skillCategories = [
  {
    id: "frontend",
    title: "Frontend Development",
    blurb: "Interfaces that feel fast, precise and considered.",
    skills: [
      { name: "React", icon: BiLogoReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#111111" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript", icon: BiLogoJavascript, color: "#F7DF1E" },
      { name: "HTML", icon: BiLogoHtml5, color: "#E34F26" },
      { name: "CSS", icon: BiLogoCss3, color: "#1572B6" },
      { name: "Tailwind CSS", icon: null, color: "#38BDF8" },
      { name: "Bootstrap", icon: BiLogoBootstrap, color: "#7952B3" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    blurb: "APIs and services built to scale with the product.",
    skills: [
      { name: "Node.js", icon: BiLogoNodejs, color: "#339933" },
      { name: "Express.js", icon: SiExpress, color: "#111111" },
      { name: "REST APIs", icon: AiOutlineApi, color: "#2E5BFF" },
      { name: "JWT Auth", icon: null, color: "#111111" },
      { name: "Google OAuth", icon: null, color: "#EA4335" },
      { name: "Zod", icon: null, color: "#3E67B1" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    blurb: "Modelling data for real, evolving products.",
    skills: [
      { name: "MongoDB", icon: BiLogoMongodb, color: "#47A248" },
      { name: "PostgreSQL", icon: BiLogoPostgresql, color: "#4169E1" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "SQL", icon: BsDatabaseFill, color: "#2E5BFF" },
    ],
  },
  {
    id: "languages",
    title: "Programming Languages",
    blurb: "Fluent across the modern web stack.",
    skills: [
      { name: "JavaScript", icon: BiLogoJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Python", icon: FaPython, color: "#3776AB" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    blurb: "The workflow that keeps shipping calm and repeatable.",
    skills: [
      { name: "Git", icon: BsGit, color: "#F05032" },
      { name: "GitHub", icon: BsGithub, color: "#111111" },
      { name: "Figma", icon: BiLogoFigma, color: "#F24E1E" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "Vercel", icon: SiVercel, color: "#111111" },
      { name: "Netlify", icon: SiNetlify, color: "#00C7B7" },
      { name: "Firebase", icon: BiLogoFirebase, color: "#FFCA28" },
      { name: "Cloudinary", icon: SiCloudinary, color: "#3448C5" },
      { name: "Docker", icon: null, color: "#2496ED" },
      { name: "AWS", icon: FaAws, color: "#232F3E" },
      { name: "Google Cloud", icon: SiGooglecloud, color: "#4285F4" },
      { name: "Render", icon: AiOutlineCloud, color: "#46E3B7" },
    ],
  },
  {
    id: "ai",
    title: "AI & Emerging Technologies",
    blurb: "Wiring intelligence into everyday products.",
    skills: [
      { name: "Generative AI", icon: TbBrandOpenai, color: "#111111" },
      { name: "Gemini API", icon: null, color: "#4285F4" },
      { name: "Groq", icon: null, color: "#F55036" },
      { name: "AI Automation", icon: null, color: "#2E5BFF" },
      { name: "QR & Analytics", icon: TbApi, color: "#2E5BFF" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Projects — all real; links preserved from the live portfolio       */
/* ------------------------------------------------------------------ */

export const projects = [
  {
    id: "taprate",
    name: "Taprate",
    tagline: "Smart QR business platform",
    description:
      "A smart QR stand platform that turns any table or counter into a live digital profile — customers tap to view the business, call, message on WhatsApp or leave a review, while owners track every scan from an analytics dashboard.",
    image: "assets/taprate-cover.jpg",
    category: "SaaS Product",
    accent: "#2E5BFF",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "TanStack Query", "Framer Motion", "Node.js"],
    live: "https://taprate-platform.vercel.app",
    github: null,
    featured: true,
  },
  {
    id: "sssgrowtech",
    name: "SSS Grow Tech",
    tagline: "Agency platform for my own startup",
    description:
      "The digital home of my startup — a premium IT services platform with service showcases, portfolio, blog and a full enquiry flow. Built end-to-end as Founder: MERN architecture with Google OAuth, JWT auth and Cloudinary media.",
    image: "assets/sss-grow-tech-cover.png",
    category: "Founder Venture",
    accent: "#2E5BFF",
    tech: ["MongoDB", "Express", "React", "Node.js", "Tailwind CSS", "Google OAuth"],
    live: "https://sss-grow-tech-2-0.vercel.app/",
    github: null,
    featured: true,
  },
  {
    id: "livepharma",
    name: "Live Pharma",
    tagline: "Pharma trading & distribution",
    description:
      "A pharmaceutical trading platform connecting global buyers with qualified sources for APIs, intermediates, excipients and finished formulations — with an enquiry desk and a 250+ molecule catalogue.",
    image: "assets/pharma-cover.jpg",
    category: "Business Platform",
    accent: "#2E5BFF",
    tech: ["Next.js", "React", "Tailwind CSS", "Mongoose", "GSAP", "Lenis"],
    live: "https://live-pharma.vercel.app",
    github: null,
    featured: true,
  },
  {
    id: "cashcraft",
    name: "CashCraft",
    tagline: "AI-powered expense tracker",
    description:
      "An AI-assisted money management app that categorises and analyses spending, with interactive dashboards, secure JWT auth and scheduled background jobs — powered by Gemini and Groq on the server.",
    image: "assets/cashcraft-logo.png",
    fit: "contain",
    category: "AI Application",
    accent: "#2E5BFF",
    tech: ["React", "Vite", "Tailwind CSS", "Recharts", "Node.js", "MongoDB", "Gemini API"],
    live: "https://craft-cash-alpha.vercel.app/",
    github: null,
    featured: true,
  },
  {
    id: "blogora",
    name: "Blogora",
    tagline: "Full-stack publishing platform",
    description:
      "A modern publishing platform with rich article creation, image uploads, auth and a personalised feed — a complete MERN build with TanStack Query on the client and a hardened Express API behind it.",
    image: "assets/blogora-cover.jpg",
    category: "Full-Stack App",
    accent: "#2E5BFF",
    tech: ["React", "Vite", "TanStack Query", "Express", "MongoDB", "JWT", "Multer"],
    live: "https://blog-ora-app.vercel.app/",
    github: null,
    featured: false,
  },
  {
    id: "devhub",
    name: "DevHub",
    tagline: "Community platform for developers",
    description:
      "A social platform where developers share work, connect and collaborate — with feeds, profiles and real-time interactions across a React frontend and an Express + MongoDB backend.",
    image: "assets/thedevhub.png",
    category: "Social Platform",
    accent: "#2E5BFF",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    live: "https://the-dev-hub.vercel.app/",
    github: null,
    featured: false,
  },
  {
    id: "bcrs",
    name: "BCRS India",
    tagline: "Bharat calling & registry services",
    description:
      "A business services platform for company registration, compliance and calling solutions — built for Indian founders who need paperwork and outreach handled in one place.",
    image: "assets/bcrs.png",
    category: "Business Platform",
    accent: "#2E5BFF",
    tech: ["React", "Tailwind CSS", "Node.js"],
    live: "https://bcrs-india.vercel.app/",
    github: null,
    featured: false,
  },
  {
    id: "infina",
    name: "InfinaCode",
    tagline: "Coding platform with earn & grow",
    description:
      "A coding and learning platform that rewards progress — practice tracks, challenges and a growth system designed to keep learners shipping code every day.",
    image: "assets/infina.png",
    category: "EdTech Platform",
    accent: "#2E5BFF",
    tech: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    live: "https://infina-coding-platform.vercel.app/",
    github: null,
    featured: false,
  },
];

// Retained for compatibility with anything referencing the old numeric ids.
export const legacyProjects = projects.map((p, i) => ({ ...p, id: i + 1 }));
