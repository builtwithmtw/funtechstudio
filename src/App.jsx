import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AppShowcase from './components/AppShowcase';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import { motion, useScroll, useSpring } from 'framer-motion';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-white flex flex-col selection:bg-accent selection:text-white">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-accent z-[100] origin-left"
        style={{ scaleX }}
      />

      <Navbar />

      <main className="flex-grow">
        <Hero />
        <AppShowcase />
        <Features />
        <Testimonials />

        {/* Mission / About Section Refined */}
        <section id="about" className="py-44 bg-primary text-white overflow-hidden relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-5 pointer-events-none"
            style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '60px 60px' }}
          />

          <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <h2 className="text-sm font-black uppercase tracking-[0.5em] text-accent mb-12">The Manifesto</h2>
              <p className="max-w-5xl mx-auto text-3xl md:text-5xl lg:text-6xl font-black leading-[1.1] mb-20 tracking-tighter">
                "We believe technology should be an <span className="text-accent italic">invisible</span> force of empowerment,
                crafting tools that amplify human potential through <span className="underline decoration-accent underline-offset-[16px]">radical</span> simplicity."
              </p>

              <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale">
                <div className="text-2xl font-black tracking-tighter italic">GOOGLE</div>
                <div className="text-2xl font-black tracking-tighter italic">ANDROID</div>
                <div className="text-2xl font-black tracking-tighter italic">QUALCOMM</div>
                <div className="text-2xl font-black tracking-tighter italic">NVIDIA</div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
