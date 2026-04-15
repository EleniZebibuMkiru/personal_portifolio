"use client"
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Database, Server, Activity } from 'lucide-react';

const realMetrics = [
  { 
    label: "Uptime SLA", 
    value: "99.99%", 
    icon: <Server size={18} />,
    description: "High-Availability Clusters",
    detail: "Fault-Tolerant Infrastructure"
  },
  { 
    label: "API Latency", 
    value: "< 250ms", 
    icon: <Zap size={18} />,
    description: "Optimized Edge Routing",
    detail: "Next.js 15 App Router"
  },
  { 
    label: "Security Audit", 
    value: "A+", 
    icon: <ShieldCheck size={18} />,
    description: "KYC & Data Encryption",
    detail: "Banking-Grade Compliance"
  },
  { 
    label: "Query Speed", 
    value: "10ms", 
    icon: <Database size={18} />,
    description: "Indexed SQL Execution",
    detail: "Complex Join Optimization"
  },
];

export default function Metrics() {
  return (
    <section id="metrics" className="relative bg-white dark:bg-[#030303] py-32 overflow-hidden transition-colors duration-500">
      
      {/* Neural Grid Background */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#2563eb 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }} />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* HEADER */}
        <div className="mb-24 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="px-4 py-1 rounded-full border border-blue-500/30 bg-blue-500/5 text-blue-600 dark:text-blue-400 text-[10px] uppercase tracking-[0.4em] mb-6 font-bold"
          >
            System Performance Benchmarks
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-black text-black dark:text-white tracking-tighter leading-none uppercase">
            Architecture <span className="text-blue-600 italic">Metrics</span>
          </h2>
        </div>

        {/* METRICS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {realMetrics.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: "circOut" }}
              className="relative p-8 rounded-[40px] bg-zinc-100 dark:bg-zinc-900/10 border border-black/5 dark:border-white/5 hover:border-blue-500/40 transition-all duration-500 group backdrop-blur-sm"
            >
              <div className="absolute top-6 right-6 text-blue-500/20 group-hover:text-blue-600 transition-colors">
                <Activity size={16} />
              </div>

              <div className="mb-6 inline-flex p-3 rounded-2xl bg-white dark:bg-zinc-800/30 border border-black/5 dark:border-white/5 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                {stat.icon}
              </div>
              
              <div className="space-y-1">
                <span className="text-5xl font-black text-black dark:text-white tracking-tighter block">
                  {stat.value}
                </span>
                <span className="text-blue-600 dark:text-blue-400 font-mono text-[10px] uppercase tracking-[0.2em] block pt-2 font-bold">
                  {stat.label}
                </span>
              </div>

              <div className="mt-8 pt-6 border-t border-black/5 dark:border-white/5 space-y-2">
                <p className="text-zinc-600 dark:text-zinc-400 text-xs font-medium tracking-tight">
                  {stat.description}
                </p>
                <p className="text-zinc-400 dark:text-zinc-600 text-[9px] uppercase tracking-widest leading-none">
                  {stat.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* SCANNER LINE */}
        <div className="mt-24 relative h-px w-full bg-black/5 dark:bg-white/5 overflow-hidden">
          <motion.div 
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="h-full w-1/3 bg-gradient-to-r from-transparent via-blue-600 to-transparent"
          />
        </div>
      </div>
    </section>
  );
}