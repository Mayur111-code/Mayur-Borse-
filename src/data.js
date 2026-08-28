import {
  BiLogoGmail,
  BiGlobe,
  BiLogoPostgresql,
} from "react-icons/bi";
import {
  BsGithub,
  BsGit,
  BsWindow,
} from "react-icons/bs";
import { IoLogoLinkedin, IoLogoTwitter } from "react-icons/io5";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaBootstrap,
} from "react-icons/fa";
import { SiExpress, SiMongodb, SiPostman, SiVercel, SiNetlify, SiFirebase, SiRailway, SiRender } from "react-icons/si";
import { VscTerminal } from "react-icons/vsc";
import { RiTailwindCssFill } from "react-icons/ri";
import { CgFigma, CgWebsite } from "react-icons/cg";
import { TbWorld } from "react-icons/tb";

export const EMAIL = "mayurborse7440@gmail.com";
export const PHONE = "7028507985";
export const RESUME_PATH = "assets/resume.pdf";

export const socials = [
  { Icon: BiLogoGmail, link: `mailto:${EMAIL}`, label: "Email" },
  { Icon: IoLogoLinkedin, link: "https://www.linkedin.com/in/mayur-borse-88b802367/", label: "LinkedIn" },
  { Icon: IoLogoTwitter, link: "https://twitter.com/mayurborse", label: "Twitter" },
  { Icon: BsGithub, link: "https://github.com/Mayur111-code", label: "GitHub" },
];

/* -------- Skills categorised ---------- */
export const skillCategories = [
  {
    title: "Frontend",
    icon: CgWebsite,
    skills: [
      { name: "HTML", Icon: FaHtml5, color: "#E34F26" },
      { name: "CSS", Icon: FaCss3Alt, color: "#1572B6" },
      { name: "JavaScript", Icon: FaJs, color: "#F7DF1E" },
      { name: "React JS", Icon: FaReact, color: "#61DAFB" },
      { name: "Bootstrap", Icon: FaBootstrap, color: "#7952B3" },
      { name: "Tailwind CSS", Icon: RiTailwindCssFill, color: "#38BDF8" },
    ],
  },
  {
    title: "Backend",
    icon: BiGlobe,
    skills: [
      { name: "Node.js", Icon: FaNodeJs, color: "#339933" },
      { name: "Express.js", Icon: SiExpress, color: "#4A4A55" },
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
      { name: "SQL", Icon: BiLogoPostgresql, color: "#4169E1" },
      { name: "REST API", Icon: TbWorld, color: "#6366F1" },
    ],
  },
  {
    title: "Tools",
    icon: VscTerminal,
    skills: [
      { name: "Git", Icon: BsGit, color: "#F05032" },
      { name: "GitHub", Icon: BsGithub, color: "#181717" },
      { name: "Figma", Icon: CgFigma, color: "#A259FF" },
      { name: "Postman", Icon: SiPostman, color: "#FF6C37" },
      { name: "Terminal", Icon: VscTerminal, color: "#4A4A55" },
    ],
  },
  {
    title: "Deployment",
    icon: BsWindow,
    skills: [
      { name: "Vercel", Icon: SiVercel, color: "#181717" },
      { name: "Netlify", Icon: SiNetlify, color: "#00C7B7" },
      { name: "Firebase", Icon: SiFirebase, color: "#FFCA28" },
      { name: "Render", Icon: SiRender, color: "#46E3B7" },
      { name: "Railway", Icon: SiRailway, color: "#7B3FF2" },
    ],
  },
];

/* -------- Projects ---------- */
export const projects = [
  {
    id: 1,
    title: "Earn and Grow (infina-code)",
    description:
      "Infina Coding Platform is an interactive coding website where users can solve programming challenges, earn points, unlock badges, and redeem rewards. It includes a dynamic leaderboard, user dashboard, progress tracking, and a gamified learning experience to improve coding skills.",
    image: "/assets/infina.png",
    link: "https://infina-coding-platform.vercel.app/",
    tech: ["React", "Node.js", "MongoDB", "Tailwind"],
  },
  {
    id: 2,
    title: "devHub",
    description:
      "devHub is a developer platform where developers can share their own project posts. Other developers can explore these projects and send collaboration requests to work together on them.",
    image: "/assets/thedevhub.png",
    link: "https://the-dev-hub.vercel.app/",
    tech: ["MERN", "JWT", "Express", "MongoDB"],
  },
  {
    id: 3,
    title: "BCRS INDIA",
    description:
      "BCRS is a Bharat Complaint Resolution System where users can submit complaints, track their status, and communicate with support. Admins and officers can manage, assign, and resolve grievances efficiently through a secure role-based dashboard.",
    image: "/assets/bcrs.png",
    link: "https://bcrs-india.vercel.app/",
    tech: ["React", "Node.js", "MongoDB", "Role-based"],
  },
  {
    id: 4,
    title: "WebCraft",
    description:
      "WebCraft is a modern startup platform where businesses can explore and request digital services such as web development, UI/UX design, and branding. Users view services, blogs, and projects while admins manage content through a secure dashboard.",
    image: "/assets/webcraft.png",
    link: "https://web-craft-services.vercel.app/",
    tech: ["React", "Node.js", "Express", "MongoDB"],
  },
];
