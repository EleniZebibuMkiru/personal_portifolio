"use client"
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'
import Image from 'next/image'

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home')
  const [isDarkMode, setIsDarkMode] = useState(true)

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Certificates", href: "#certificates" },
    { name: "Horizon", href: "#horizon" },
    { name: "Testimony", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ]

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      links.forEach((link) => {
        const sectionId = link.href.substring(1);
        const element = document.getElementById(sectionId);
        
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(sectionId);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [links]);

  return (
    <motion.nav 
      initial={{ y: -100 }} 
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-[100] flex justify-between items-center px-6 md:px-12 py-4 backdrop-blur-xl border-b border-white/5 bg-black/60"
    >
      {/* 1. LEFT SIDE: Brand Name (Clean & Formal) */}
      <a href="#home" className="text-lg font-bold tracking-tight text-white">
        Eleni Zebibu
      </a>
      
      {/* 2. CENTER: Navigation Links */}
      <div className="hidden lg:flex gap-8 items-center">
        {links.map((link) => (
          <a 
            key={link.href} 
            href={link.href} 
            className={`text-[10px] uppercase tracking-[0.2em] font-bold transition-all duration-300 ${
              activeSection === link.href.substring(1) 
              ? 'text-blue-500' 
              : 'text-zinc-500 hover:text-white'
            }`}
          >
            {link.name}
          </a>
        ))}
      </div>

      {/* 3. RIGHT SIDE: Theme Toggle + Small Profile Photo */}
      <div className="flex items-center gap-5">
        <button 
          onClick={() => {
            setIsDarkMode(!isDarkMode);
            document.documentElement.classList.toggle('light-mode');
          }}
          className="p-2 rounded-full bg-white/5 text-zinc-400 hover:text-white transition-all border border-white/5"
        >
          {isDarkMode ? <Sun size={14} /> : <Moon size={14} />}
        </button>

        {/* Small Profile Image replaced ELU brand text here */}
        <motion.div 
          whileHover={{ scale: 1.1 }}
          className="relative w-9 h-9 rounded-full overflow-hidden border border-zinc-800 hover:border-blue-600 transition-colors duration-300"
        >
          <Image 
            src="/profile.jpg" 
            alt="Eleni Zebibu"
            fill
            className="object-cover"
            unoptimized
          />
        </motion.div>
      </div>

      {/* Mobile Menu Indicator */}
      <div className="lg:hidden text-blue-500 font-mono text-[10px] uppercase tracking-widest bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
        {activeSection}
      </div>
    </motion.nav>
  )
}

export default Navbar