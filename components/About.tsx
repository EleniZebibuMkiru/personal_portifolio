"use client"
import { motion } from 'framer-motion';
import { User, Coffee, MapPin, Target, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-white dark:bg-[#050505] relative overflow-hidden transition-colors duration-500">
      {/* Decorative background element - Changed to Blue */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto">
        {/* --- CENTERED HEADER SECTION --- */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 flex flex-col items-center text-center"
        >
          <h2 className="text-5xl md:text-6xl font-black text-black dark:text-white tracking-tighter uppercase">
            About Me
          </h2>
          {/* Blue Divider */}
          <div className="h-1 w-20 bg-blue-600 my-6 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.4)]" /> 
          <p className="text-zinc-500 font-mono uppercase tracking-[0.3em] text-xs">
            The Engineer Behind the Architecture
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* 1. THE BIO (Large Bento) */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="lg:col-span-8 p-10 rounded-[40px] bg-zinc-100 dark:bg-zinc-900/20 border border-black/5 dark:border-white/5 backdrop-blur-xl relative overflow-hidden group"
          >
            <Sparkles className="absolute top-8 right-8 text-blue-500/10 group-hover:text-blue-500/40 transition-colors" size={40} />
            
            <h3 className="text-2xl font-bold text-black dark:text-white mb-6 flex items-center gap-3">
              <User size={24} className="text-blue-600" /> Professional Profile
            </h3>
            
            <div className="space-y-6 text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed">
              <p>
                I am <span className="text-black dark:text-white font-semibold">Eleni Zebibu</span>, a dedicated 
                <span className="text-black dark:text-white font-semibold"> Full-Stack Developer</span> and 
                <span className="text-blue-600 dark:text-blue-500 font-semibold"> Systems Architect</span> based in Addis Ababa. 
                My approach to engineering is defined by a commitment to technical excellence and 
                the creation of high-performance digital ecosystems.
              </p>
              <p>
                With a specialized focus on <span className="text-black dark:text-white">React, Next.js 15, TypeScript, and AI-driven integrations</span>, 
                I bridge the gap between complex backend logic and seamless, user-centric interfaces.
              </p>

              <p>
                I thrive on transforming technical requirements into polished, high-speed solutions—whether 
                it&apos;s developing automated hotel management systems or architecting robust e-commerce platforms.
              </p>
            </div>
          </motion.div>

          {/* 2. THE LOCATION (Interactive Bento) */}
          <motion.a 
            href="https://maps.google.com"
            target="_blank" 
            rel="noopener noreferrer"
            whileHover={{ y: -5 }}
            className="lg:col-span-4 p-10 rounded-[40px] bg-zinc-100 dark:bg-zinc-900/20 border border-black/5 dark:border-white/5 backdrop-blur-xl flex flex-col justify-center items-center text-center group cursor-pointer"
          >
            <div className="w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600/20 transition-all duration-300">
              <MapPin className="text-blue-600" size={32} />
            </div>
            
            <h4 className="text-zinc-500 uppercase tracking-widest text-[10px] font-bold mb-2">
              Operations Base
            </h4>
            
            <p className="text-2xl font-bold text-black dark:text-white tracking-tight">
              Addis Ababa, <br/>Ethiopia
            </p>

            <div className="mt-6 py-2 px-4 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-center gap-3 group-hover:border-blue-500/30 transition-colors">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-mono uppercase tracking-widest">
                Open in Maps
              </span>
            </div>
          </motion.a>

          {/* 3. QUICK FACTS (Small Bento) */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="lg:col-span-4 p-10 rounded-[40px] bg-blue-600/5 border border-blue-500/10 backdrop-blur-xl"
          >
            <h4 className="text-black dark:text-white font-bold mb-6 flex items-center gap-2">
              <Coffee size={20} className="text-blue-500" /> Daily Drivers
            </h4>
            <ul className="space-y-3 text-sm text-zinc-500 font-mono">
              <li>▹ Clean Code Architecture</li>
              <li>▹ Constant Self-Education</li>
              <li>▹ Scalable Backend Logic</li>
              <li>▹ High-End UI Aesthetics</li>
              <li>▹ AI-Enhanced Functionality</li>
              <li>▹ Performance Optimization</li>
              <li>▹ Collaborative Problem Solving</li>
              <li>▹ User-Centric Design</li>
            </ul>
          </motion.div>

          {/* 4. THE VISION (Medium Bento) */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="lg:col-span-8 p-10 rounded-[40px] bg-zinc-100 dark:bg-zinc-900/20 border border-black/5 dark:border-white/5 backdrop-blur-xl group"
          >
            <h3 className="text-2xl font-bold text-black dark:text-white mb-6 flex items-center gap-3">
              <Target size={24} className="text-blue-600" /> Professional Philosophy
            </h3>
            <p className="text-zinc-500 dark:text-zinc-400 text-xl leading-relaxed italic font-light">
              &quot;I believe that technology should be <span className="text-black dark:text-white">invisible</span>. 
              When a system is architected with excellence, the user doesn&apos;t see the complexity—they only 
              experience the <span className="text-blue-600 dark:text-blue-400">seamless result</span>.&quot;
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
