import React from 'react';
import { motion } from 'framer-motion';
import { Download, Sparkles, Star } from 'lucide-react';
import heroMockup from '../assets/hero-mockup.png';

const Hero = () => {
    return (
        <section className="relative pt-44 pb-32 lg:pt-56 lg:pb-48 overflow-hidden bg-white">
            {/* Dynamic Background Elements */}
            <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -z-10 animate-pulse" />
            <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-sky-200/20 rounded-full blur-[100px] -z-10" />

            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="inline-flex items-center space-x-2 py-2 px-4 rounded-full bg-slate-50 border border-slate-100 text-slate-600 text-xs font-black uppercase tracking-[0.2em] mb-8 shadow-sm">
                            <Sparkles className="w-3.5 h-3.5 text-accent" />
                            <span>Next Gen App Studio</span>
                        </div>

                        <h1 className="text-6xl md:text-8xl font-black text-primary mb-8 tracking-tighter leading-[1.05]">
                            We craft apps that <span className="text-accent italic">define</span> the future.
                        </h1>

                        <p className="text-xl md:text-2xl text-slate-500 mb-14 leading-relaxed font-medium">
                            A studio dedicated to building high-performance, aesthetically stunning,
                            and user-centric Android applications for the modern era.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 w-full"
                    >
                        <a
                            href="#apps"
                            className="btn-gradient w-full sm:w-auto px-10 py-5 rounded-2xl font-black text-lg flex items-center justify-center space-x-3 active:scale-95 group"
                        >
                            <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
                            <span>View Portfolio</span>
                        </a>
                        <div className="flex items-center space-x-4 px-6 py-4 bg-slate-50 rounded-2xl border border-slate-100">
                            <div className="flex -space-x-2">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white shadow-sm flex items-center justify-center text-[8px] font-bold text-slate-500 overflow-hidden">
                                        <img src={`https://i.pravatar.cc/100?u=${i}`} alt="user" />
                                    </div>
                                ))}
                            </div>
                            <div className="text-left">
                                <div className="flex items-center text-accent">
                                    {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
                                </div>
                                <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Trusted by 2M+ Users</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Hero Image Mockup */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 40 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-24 relative max-w-6xl mx-auto"
                >
                    <div className="relative z-10 p-2 glass rounded-[3.5rem] shadow-2xl overflow-hidden group">
                        <img
                            src={heroMockup}
                            alt="Studio Apps Showcase"
                            className="w-full h-auto rounded-[3rem] group-hover:scale-[1.02] transition-transform duration-[2s] ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent pointer-events-none" />
                    </div>

                    {/* Floating Accents */}
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl -z-10 animate-pulse" />
                    <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-sky-100 rounded-full blur-3xl -z-10" />
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
