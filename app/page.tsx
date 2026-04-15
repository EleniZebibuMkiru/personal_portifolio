import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About'; // Changed from 'about' to 'About'
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Certeficate from '@/components/Certeficate';
import Testimony from '@/components/Testimony';
import Horizon from '@/components/Horizon';
import Contact from '@/components/Contact'; // Added Contact component
import Footer from '@/components/Footer';

// ... imports stay the same
// ... (Your imports remain the same)

export default function Home() {
  return (
    <main className="bg-[#050505] min-h-screen text-white selection:bg-blue-500/30">
      <Navbar />

      <div className="flex flex-col">
        <Hero />
        
        <section id="about">
          <About /> 
        </section>

        <section id="skills">
          <Skills />
        </section>

        <section id="projects">
          <Projects />
        </section>

        {/* 1. TECHNICAL PROOF */}
        <section id="certificates">
          <Certeficate />
        </section>

        {/* 2. THE VISUAL BRIDGE (Horizon) */}
        <section id="horizon">
          <Horizon />
        </section>

        {/* 3. SOCIAL PROOF (Testimonials) */}
        <section id="testimonials">
          <Testimony />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </div>

      <Footer />
    </main>
  );
}