import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="px-5 lg:px-28 flex mt-10 justify-between flex-col lg:flex-row" id="about">
      <motion.div
        className="lg:w-1/2"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 10 }}
        viewport={{ once: true }}
      >
        <img src="/assets/about-me.svg" alt="About Me Illustration" />
               

      </motion.div>

      <motion.div
        className="lg:w-1/2"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 10, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <h2 className="lg:text-4xl text-2xl mt-4 lg:mt-0">
          About <span className="font-extrabold">Me</span>
        </h2>

        <p className="text-[#71717A] text-sm/6 lg:text-base mt-5 lg:mt-10">
          I'm a dedicated MERN Stack Developer who loves building clean, fast, and user-friendly web applications. 
          I specialize in <strong>React.js, Node.js, Express.js, and MongoDB</strong> and enjoy turning ideas into fully functional products.
        </p>

        <p className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          My development journey started with a curiosity for how websites work, and over time it grew into a passion for creating modern UI/UX, optimized backend systems, and complete full-stack projects. 
          I constantly learn new technologies and focus on writing clean, scalable code.
        </p>

        <p className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          I’ve worked on multiple real-world projects including AI assistants, chat applications, and full-stack platforms. 
          I'm currently exploring <strong>cloud deployment, API integrations, and advanced JavaScript patterns</strong> to level up even further.
        </p>

        <p className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          Outside of coding, I enjoy creating UI designs, sharing knowledge, and constantly improving my skills. 
          Feel free to connect with me on LinkedIn or check out my latest work on GitHub.
        </p>

      </motion.div>
    </div>
  );
}
