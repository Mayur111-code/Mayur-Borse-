import React from 'react';
import { TbExternalLink } from "react-icons/tb";
import { motion } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: "Earn and Grow (infina-code)",
    description:"Infina Coding Platform is an interactive coding website where users can solve programming challenges, earn points, unlock badges, and redeem rewards. The platform includes a dynamic leaderboard, user dashboard, progress tracking, and a gamified learning experience to improve coding skills.",
    image: "/assets/infina.png",
    link: "https://infina-coding-platform.vercel.app/"
  },
  {
    id: 2,
    title: "devHub",
    description: "devHub is a developer platform where developers can share their own project posts. Other developers can explore these projects and send collaboration requests to work together on them.",
    image: "/assets/thedevhub.png",
    link: "https://the-dev-hub.vercel.app/"
  },
  {
  id: 3,
  title: "BCRS INDIA",
  description:
    "BCRS is a Bharat Complaint Resolution System where users can submit complaints, track their complaint status, and communicate with support. Admins and officers can manage, assign, and resolve grievances efficiently through a secure role-based dashboard.",
  image: "/assets/bcrs.png",
  link: "https://bcrs-india.vercel.app/"
},
{
  
  id: 4,
  title: "WebCraft",
  description:
    "WebCraft is a modern startup platform where businesses can explore and request digital services such as web development, UI/UX design, and branding. Users can view services, blogs, and projects, while admins manage services, publish blogs, add projects, and control platform content through a secure admin dashboard.",
  image: "/assets/webcraft.png",
  link: "https://web-craft-services.vercel.app/"

}

];

export default function Projects() {
  return (
    <div className="bg-black px-5 lg:px-28 py-8 my-8 lg:py-16 lg:my-16" id="projects">
      <h2 className="text-2xl lg:text-4xl text-center text-white">
        My <span className="font-extrabold">Projects</span>
      </h2>

      <div className="lg:mt-16 mt-8 lg:space-y-16 space-y-8 lg:pb-6 pb-3">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            className={`flex justify-between items-center flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 10, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <div className="lg:w-[500px] w-full rounded-2xl overflow-hidden">
              <img
                className="w-full h-full hover:scale-105 transition-all duration-500 cursor-pointer object-cover"
                src={project.image}
                alt={project.title}
              />
            </div>

            <div className="lg:w-1/2 lg:space-y-6 space-y-4">
              <h2 className="font-extrabold text-white mt-5 lg:mt-0 text-3xl lg:text-5xl">
                {String(project.id).padStart(2, "0")}
              </h2>
              <p className="font-bold text-white text-xl lg:text-3xl">{project.title}</p>

              <p className="font-light text-sm/6 lg:text-base text-[#71717A]">
                {project.description}
              </p>
              <a href={project.link} className="text-white mt-3 block" target="_blank" rel="noopener noreferrer">
                <TbExternalLink size={23} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
