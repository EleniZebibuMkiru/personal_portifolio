"use client";
import { motion } from 'framer-motion';
import { Send, MessageSquare, Sparkles, Mail, Phone, ExternalLink } from 'lucide-react';

export default function ContactForm() {
  const directContacts = [
    { 
      icon: <Mail size={16} />, 
      label: "Email", 
      value: "elenizebibu41@gmail.com", 
      href: "mailto:elenizebibu41@gmail.com" 
    },
    { 
      icon: <Send size={16} />, 
      label: "Telegram", 
      value: "@Elu85", 
      href: "https://t.me/Elu85" 
    },
    { 
      icon: <Phone size={16} />, 
      label: "Phone", 
      value: "0965471115", 
      href: "tel:0965471115" 
    },
  ];

  return (
    <section id="contact" className="py-24 bg-black">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* SINGLE INTEGRATED BENTO FORM */}
        <div className="relative group max-w-4xl mx-auto">
          {/* Subtle Outer Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 rounded-[3rem] blur-xl opacity-50 group-hover:opacity-100 transition duration-1000"></div>
          
          <div className="relative bg-zinc-900/90 border border-white/10 p-8 md:p-12 rounded-[3rem] overflow-hidden">
            
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              
              {/* LEFT SIDE: THE PITCH */}
              <div>
                <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 mb-6">
                  <MessageSquare size={32} />
                </div>
                <h3 className="text-4xl font-bold text-white mb-4 tracking-tighter">
                  Start a <span className="text-blue-500 italic">Project</span>
                </h3>
                <p className="text-zinc-400 leading-relaxed mb-6">
                  Ready to build something exceptional? Leave a message regarding your 
                  architectural needs or full-stack projects.
                </p>
                <div className="flex items-center gap-3 text-xs font-mono text-zinc-500 uppercase tracking-widest">
                  <Sparkles size={14} className="text-blue-500" />
                  Average response: 12 Hours
                </div>
              </div>

              {/* RIGHT SIDE: THE ACTUAL FORM */}
              <form
                action="mailto:elenizebibu41@gmail.com"
                method="POST"
                encType="text/plain"
                className="flex flex-col gap-4"
              >
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 ml-2" htmlFor="userEmail">
                    Your Email
                  </label>
                  <input
                    id="userEmail"
                    name="Email"
                    type="email"
                    required
                    placeholder="name@company.com"
                    className="w-full p-4 rounded-2xl bg-black/50 text-white border border-white/5 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 outline-none transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 ml-2" htmlFor="userMessage">
                    Project Details
                  </label>
                  <textarea
                    id="userMessage"
                    name="Message"
                    required
                    rows={4}
                    placeholder="Tell me about your project goals..."
                    className="w-full p-4 rounded-2xl bg-black/50 text-white border border-white/5 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 outline-none transition-all resize-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-4 mt-2 bg-blue-600 hover:bg-blue-500 text-white font-bold uppercase tracking-widest rounded-2xl shadow-lg shadow-blue-500/20 flex items-center justify-center gap-3 transition-all"
                >
                  <Send size={18} />
                  Send Message
                </motion.button>
              </form>
            </div>

            {/* NEW BOTTOM SECTION: DIRECT CONTACT LINKS */}
            <div className="mt-12 pt-10 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-6">
              {directContacts.map((contact, index) => (
                <a 
                  key={index}
                  href={contact.href}
                  className="flex items-center gap-4 group/item hover:bg-white/5 p-3 rounded-2xl transition-all"
                >
                  <div className="text-zinc-500 group-hover/item:text-blue-500 transition-colors">
                    {contact.icon}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-tighter text-zinc-600">{contact.label}</span>
                    <span className="text-sm text-zinc-300 font-medium group-hover/item:text-white transition-colors">
                      {contact.value}
                    </span>
                  </div>
                  <ExternalLink size={12} className="ml-auto opacity-0 group-hover/item:opacity-40 text-zinc-400" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}