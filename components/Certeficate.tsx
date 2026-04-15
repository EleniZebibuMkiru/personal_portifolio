"use client";
import { motion } from 'framer-motion';
import { Award, FileText, ExternalLink } from 'lucide-react';

const certs = [
  { 
    title: "The Complete Full-Stack Web Development Bootcamp", 
    issuer: "Dr. Angela Yu", 
    date: "Dec 2025",
    pdf: "/docs/udemy-fullstack.pdf",
    category: "Full-Stack",
    platform: "udemy"
  },
  { 
    title: "React JS Web Development + Next.Js 15", 
    issuer: "Ivan Lourenço Gomes", 
    date: "Dec 2025",
    pdf: "/docs/udemy-nextjs.pdf",
    category: "Frontend",
    platform: "udemy"
  },
  
  { 
    title: "JavaScript Algorithms and Data Structures", 
    issuer: "freeCodeCamp", 
    date: "Oct 2025", 
    pdf: "/docs/fcc-js.pdf",
    url: "https://freecodecamp.org/certification/eleni_zebibu/javascript-algorithms-and-data-structures-v8",
    category: "Logic",
    platform: "fcc"
  },
  { 
    title: "Responsive Web Design", 
    issuer: "freeCodeCamp", 
    date: "Aug 2025", 
    pdf: "/docs/fcc-responsive.pdf",
    url: "https://freecodecamp.org/certification/eleni_zebibu/responsive-web-design",
    category: "Design",
    platform: "fcc"
  },
  { 
    title: "The Complete React Js & Redux Course", 
    issuer: "Codestars", 
    date: "Dec 2025",
    pdf: "/docs/udemy-redux.pdf",
    category: "Frontend",
    platform: "udemy"
  },
  { 
    title: "Hello React - Training for Beginners", 
    issuer: "Rob Merrill", 
    date: "Dec 2025",
    pdf: "/docs/udemy-hello.pdf",
    category: "Frontend",
    platform: "udemy"
  }
];

export default function Certificate() {
  return (
    <section id="certificates" className="py-24 bg-white dark:bg-[#050505] min-h-screen relative overflow-hidden transition-colors duration-500">
      
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* HEADER */}
        <div className="mb-20 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-7xl font-black text-black dark:text-white tracking-tighter uppercase">
              Verified <span className="text-blue-600 italic">Expertise</span>
            </h2>
            <div className="h-1.5 w-24 bg-blue-600 mt-6 mx-auto rounded-full" />
          </motion.div>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((cert, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative p-8 rounded-[35px] bg-zinc-50 dark:bg-zinc-900/30 border border-black/5 dark:border-white/5 backdrop-blur-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/10 flex items-center justify-center text-blue-600">
                    <Award size={20} />
                  </div>
                  <span className="text-[9px] font-mono font-bold text-zinc-400 bg-white dark:bg-zinc-800 border border-black/5 dark:border-white/10 px-3 py-1 rounded-lg uppercase tracking-wider">
                    {cert.category}
                  </span>
                </div>
                
                <h4 className="text-black dark:text-white font-bold text-lg leading-snug mb-2 group-hover:text-blue-600 transition-colors">
                  {cert.title}
                </h4>
                <p className="text-zinc-500 dark:text-zinc-500 text-[11px] font-mono uppercase tracking-tight">
                  {cert.issuer} • {cert.date}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {/* PDF Button - Slim and Attractive */}
                <a 
                  href={cert.pdf} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-black text-[11px] font-bold uppercase tracking-wide hover:bg-blue-600 dark:hover:bg-blue-600 hover:text-white dark:hover:text-white transition-all shadow-md active:scale-95 group/btn"
                >
                  <FileText size={14} className="group-hover/btn:scale-110 transition-transform" />
                  PDF
                </a>

                {/* VERIFY Button - Only for FCC, matching the style */}
                {cert.platform === 'fcc' && (
                  <a 
                    href={cert.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-600 text-[11px] font-bold uppercase tracking-wide hover:bg-blue-600 hover:text-white transition-all active:scale-95"
                  >
                    <ExternalLink size={14} />
                    Verify
                  </a>
                )}
              </div>

              {/* Subtle hover background glow */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-600/0 to-blue-600/0 group-hover:from-blue-600/[0.03] group-hover:to-transparent rounded-[35px] transition-all" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}