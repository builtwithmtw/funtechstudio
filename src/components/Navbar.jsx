import React, { useState, useEffect } from 'react';
import { Smartphone, Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#' },
        { name: 'Apps', href: '#apps' },
        { name: 'Features', href: '#features' },
        { name: 'About', href: '#about' },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-4 translate-y-0' : 'py-6'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6">
                <div className={`transition-all duration-500 rounded-2xl px-6 flex justify-between items-center ${isScrolled ? 'glass py-3' : 'bg-transparent py-2'
                    }`}>
                    <div className="flex items-center space-x-3 group cursor-pointer">
                        <div className="bg-primary p-2 rounded-xl group-hover:rotate-6 transition-transform duration-300">
                            <Smartphone className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-black tracking-tight text-primary">
                            FunTech<span className="text-accent opacity-80">Studio</span>
                        </span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-10">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-slate-500 hover:text-primary transition-colors font-semibold text-sm tracking-wide"
                            >
                                {link.name}
                            </a>
                        ))}
                        <button className="btn-gradient px-6 py-2.5 rounded-xl font-bold text-sm flex items-center space-x-2 active:scale-95">
                            <span>Contact</span>
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-primary p-2 focus:outline-none"
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass overflow-hidden mx-6 mt-4 rounded-2xl shadow-2xl"
                    >
                        <div className="p-6 flex flex-col space-y-6">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-slate-600 hover:text-primary font-bold text-lg"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <button className="btn-gradient py-4 rounded-xl font-bold w-full shadow-lg">
                                Get in Touch
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
