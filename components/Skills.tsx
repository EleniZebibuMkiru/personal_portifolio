"use client"
import { motion } from 'framer-motion';
import { Code, Server, Wrench, CheckCircle2 } from 'lucide-react';

const skillGroups = [
  {
    category: "Frontend",
    icon: <Code className="text-blue-500" />,
    skills: ["React.js", "Next.js 16", "TypeScript", "Tailwind CSS", "Vite"]
  },
  {
    category: "Backend",
    icon: <Server className="text-purple-500" />,
    skills: ["Node.js", "Python", "Unittest", "PostgreSQL", "Firebase"]
  },
  {
    category: "Tools & Design",
    icon: <Wrench className="text-zinc-400" />,
    skills: ["Git & GitHub", "AI Image Editing", "Responsive Design", "System Architecture"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#08080a]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
          Technical <span className="text-zinc-500">Stack</span>
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {skillGroups.map((group, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-zinc-900/20 border border-white/5 backdrop-blur-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                {group.icon}
                <h3 className="text-xl font-bold text-white">{group.category}</h3>
              </div>
              <ul className="space-y-4">
                {group.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-3 text-zinc-400 text-sm">
                    <CheckCircle2 size={14} className="text-blue-500/50" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}