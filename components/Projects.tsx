"use client";
import { motion } from 'framer-motion';
import { ExternalLink, Github, Layers, Layout, ShieldCheck, Hotel } from 'lucide-react';

const projects = [
  {
    title: "Hotel Management System",
    description: "A full-stack automation suite for cashiers and admins. Features automated calculations and Telebirr/M-Pesa integration.",
    tech: ["Next.js", "PostgreSQL", "Prisma", "Tailwind"],
    icon: <Hotel className="text-blue-500" size={24} />, // Changed to Blue
    link: "#",
    github: "#",
    size: "md:col-span-2"
  },
  {
    title: "Netflix Architecture",
    description: "High-fidelity clone focusing on immersive UI, TMDB API integration, and Framer Motion animations.",
    tech: ["React", "Firebase", "Framer Motion"],
    icon: <Layers className="text-blue-500" size={24} />, // Changed to Blue
    link: "#",
    github: "#",
    size: "md:col-span-1"
  },
  {
    title: "Online Polling System",
    description: "Real-time voting platform with an Admin Dashboard, protected routes, and live result analytics.",
    tech: ["React", "Node.js", "MongoDB"],
    icon: <ShieldCheck className="text-blue-500" size={24} />, // Changed to Blue
    link: "#",
    github: "#",
    size: "md:col-span-1"
  },
  {
    title: "Food Delivery Platform",
    description: "A comprehensive Uber Eats clone featuring complex cart logic, search filtering, and responsive design.",
    tech: ["Next.js", "Redux", "Express"],
    icon: <Layout className="text-blue-500" size={24} />, // Changed to Blue
    link: "#",
    github: "#",
    size: "md:col-span-2"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white dark:bg-black relative overflow-hidden transition-colors duration-500">
      
      {/* Background Decor - Changed to Blue Glow */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* CENTERED HEADER */}
        <div className="mb-20 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl font-black text-black dark:text-white tracking-tighter uppercase">
              Featured <span className="text-blue-600 italic">Work</span>
            </h2>
            {/* Center the Blue underline */}
            <div className="h-1.5 w-20 bg-blue-600 mt-6 mx-auto rounded-full shadow-[0_0_15px_rgba(37,99,235,0.5)]" />
          </motion.div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`group relative p-8 rounded-[40px] bg-zinc-100 dark:bg-zinc-900/20 border border-black/5 dark:border-white/5 hover:border-blue-500/30 transition-all duration-500 flex flex-col justify-between min-h-[320px] backdrop-blur-sm ${project.size}`}
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 rounded-2xl bg-white dark:bg-zinc-800/50 border border-black/5 dark:border-white/5 group-hover:scale-110 transition-transform">
                    {project.icon}
                  </div>
                  <div className="flex gap-3">
                    <a href={project.github} className="text-zinc-400 hover:text-blue-500 transition-colors">
                      <Github size={20} />
                    </a>
                    <a href={project.link} className="text-zinc-400 hover:text-blue-500 transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-black dark:text-white mb-3 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed mb-6 max-w-md">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t, idx) => (
                  <span key={idx} className="text-[10px] font-mono text-zinc-500 bg-black/5 dark:bg-white/5 px-3 py-1 rounded-full uppercase tracking-widest border border-black/5 dark:border-white/5">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}