"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star, CheckCircle2 } from 'lucide-react';

const professionalFeedbacks = [
  {
    company: "Arba Minch University",
    logo: "/logos/amu.png", // Replace with your actual logo path
    role: "Academic Project Oversight",
    text: "Eleni's approach to software engineering is remarkably disciplined. Her ability to architect clean, scalable solutions for complex university systems exceeded our technical expectations.",
    highlight: "Exceptional Architecture"
  },
  {
    company: "Little Ride",
    logo: "/logos/littleride.png", // Replace with your actual logo path
    role: "Development Partner",
    text: "Working with Eleni was a masterclass in professional reliability. She brings a rare combination of full-stack expertise and a 'zero-excuse' work ethic to every sprint.",
    highlight: "High Reliability"
  },
  {
    company: "Tina Mert",
    logo: "/logos/tinamert.png", // Replace with your actual logo path
    role: "System Integration",
    text: "Her disciplined coding standards and focus on performance UI helped us streamline our internal tools. She is a software engineer who truly understands business logic.",
    highlight: "Disciplined Execution"
  }
];

export default function Testimony() {
  return (
    <section id="testimonials" className="py-24 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* CENTERED HEADER */}
        <div className="mb-20 flex flex-col items-center text-center">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-blue-500 font-mono text-xs tracking-[0.3em] uppercase mb-4"
          >
            Industry Endorsements
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter">
            Corporate <span className="text-blue-500 italic">Feedback</span>
          </h2>
          <div className="h-1.5 w-24 bg-blue-600 mt-6 rounded-full shadow-[0_0_20px_rgba(37,99,235,0.6)]" />
        </div>

        {/* TESTIMONIAL BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {professionalFeedbacks.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group relative p-8 rounded-[2.5rem] bg-zinc-900/20 border border-white/5 hover:border-blue-500/30 transition-all duration-700 flex flex-col justify-between overflow-hidden"
            >
              {/* Decorative Background Element */}
              <div className="absolute -top-10 -right-10 text-white/5 group-hover:text-blue-500/10 transition-colors">
                <Quote size={120} strokeWidth={1} />
              </div>

              <div className="relative z-10">
                {/* LOGO PLACEHOLDER */}
                <div className="flex items-center justify-between mb-8">
                  <div className="h-12 w-32 bg-zinc-800/50 rounded-xl border border-white/10 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-500 p-2">
                    {/* <img src={item.logo} alt={item.company} className="max-h-full object-contain" /> */}
                    <span className="text-xs font-bold text-zinc-500 group-hover:text-blue-400">{item.company}</span>
                  </div>
                  <CheckCircle2 size={20} className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="fill-blue-500 text-blue-500" />
                  ))}
                </div>

                <h3 className="text-blue-400 font-mono text-[10px] uppercase tracking-widest mb-3">
                  {item.highlight}
                </h3>
                
                <p className="text-zinc-400 leading-relaxed italic text-sm md:text-base">
                  &ldquo;{item.text}&rdquo;
                </p>
              </div>

              <div className="relative z-10 pt-8 mt-8 border-t border-white/5">
                <h4 className="text-white font-bold group-hover:text-blue-400 transition-colors">
                  {item.company}
                </h4>
                <p className="text-zinc-600 text-xs font-mono mt-1">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}