"use client";
import Image from 'next/image';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } 
  }
};

export default function Hero() {
  
  const scrollToProjects = () => {
    const projectSection = document.getElementById('projects');
    if (projectSection) {
      projectSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex flex-col items-center justify-center bg-black text-white overflow-hidden px-8 pt-28 pb-16"
    >
      {/* 1. TOP NAVIGATION */}
      <nav className="absolute top-0 w-full max-w-7xl flex justify-between items-center py-10 px-6 z-50">
        <motion.h2 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="text-lg font-bold tracking-tight text-zinc-100"
        >
          Eleni Zebibu
        </motion.h2>
        <div className="hidden md:flex gap-9 text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-semibold">
          <a href="#home" className="hover:text-white transition-colors duration-300">Home</a>
          <a href="#about" className="hover:text-white transition-colors duration-300">About</a>
          <a href="#projects" className="hover:text-white transition-colors duration-300">Projects</a>
          <a href="#contact" className="hover:text-white transition-colors duration-300">Contacts</a>
        </div>
      </nav>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl w-full grid lg:grid-cols-2 gap-10 items-center z-10"
      >
        
        {/* 2. LEFT CONTENT: IMAGE (Noir Hover) */}
        <div className="relative flex justify-center items-center order-1 group">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute w-[280px] h-[280px] md:w-[420px] md:h-[420px] border-[1px] border-blue-800/20 rounded-full transition-opacity group-hover:opacity-10" 
          />
          <div className="absolute w-[260px] h-[260px] md:w-[380px] md:h-[380px] border-[12px] border-zinc-950/40 rounded-full transition-opacity group-hover:opacity-5" />
          
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: "circOut" }}
            className="relative w-64 h-64 md:w-[340px] md:h-[340px] rounded-full overflow-hidden border-[6px] border-zinc-900/60 group-hover:border-black transition-colors duration-500 shadow-xl z-10"
          >
            <Image 
              src="/profile.jpg" 
              alt="Eleni Zebibu"
              fill
              className="object-cover grayscale-0 group-hover:grayscale transition-all duration-700 ease-out"
              priority
              unoptimized
            />
            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          </motion.div>

          <div className="absolute w-[350px] h-[350px] bg-blue-900/10 blur-[130px] rounded-full transition-all duration-500 group-hover:scale-75 group-hover:bg-blue-950/5 -z-10" />
        </div>

        {/* 3. RIGHT CONTENT: TEXT */}
        <div className="space-y-6 order-2">
          <motion.div variants={itemVariants} className="flex items-center gap-3">
            <h3 className="text-3xl font-light tracking-wide italic">Hello<span className="text-blue-600">.</span></h3>
          </motion.div>
          
          <motion.div variants={itemVariants} className="relative py-1">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-[2px] bg-blue-800" />
            <h2 className="pl-16 text-2xl font-medium tracking-tight text-zinc-400">I'm Eleni</h2>
          </motion.div>

          {/* SINGLE LINE: SOFTWARE DEVELOPER */}
          <motion.h1 
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter whitespace-nowrap text-white"
          >
            Software <span className="text-blue-600">Developer</span>
          </motion.h1>

          <motion.div variants={itemVariants} className="flex gap-5 pt-4">
            <button 
              onClick={scrollToProjects}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-[0.15em] rounded-sm transition-all shadow-md active:scale-95"
            >
              PROJECTS
            </button>
            
            <a 
              href="/resume.pdf" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-zinc-700 hover:border-blue-600 text-zinc-300 hover:text-white text-xs font-bold uppercase tracking-[0.15em] rounded-sm transition-all active:scale-95 flex items-center justify-center"
            >
              DOWNLOAD CV
            </a>
          </motion.div>
        </div>

      </motion.div>

      {/* 4. TECH BAR */}
      <motion.div 
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.7 }}
        className="absolute bottom-10 w-full max-w-7xl px-6"
      >
        <div className="flex flex-wrap justify-between gap-4 items-center py-7 border-t border-zinc-900/40 text-zinc-500 font-mono text-[10px] tracking-[0.35em] uppercase">
          <span className="hover:text-white transition-colors">NEXT.js</span>
          <span className="hover:text-white transition-colors">TypeScript</span>
          <span className="hover:text-white transition-colors">Python</span>
          <span className="hover:text-white transition-colors">PostgreSQL</span>
          <span className="hover:text-white transition-colors">AWS</span>
          <span className="hover:text-white transition-colors">Docker</span>
          <span className="hover:text-white transition-colors">SYSTEM DESIGN</span>
        </div>
      </motion.div>
    </section>
  );
}