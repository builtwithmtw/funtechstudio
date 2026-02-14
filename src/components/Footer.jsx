import React from 'react';
import { Smartphone, Twitter, Github, Linkedin, Instagram, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-primary text-white pt-32 pb-16 relative overflow-hidden">
            {/* Decorative background element */}
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px] translate-x-1/2 translate-y-1/2" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
                    <div className="lg:col-span-5 space-y-10">
                        <div className="flex items-center space-x-3">
                            <div className="bg-accent p-2 rounded-xl rotate-3">
                                <Smartphone className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-2xl font-black tracking-tighter italic">FunTech Studio.</span>
                        </div>

                        <p className="text-slate-400 text-lg leading-relaxed max-w-md font-medium">
                            We define the next generation of mobile experiences. Based in Silicon Valley,
                            serving users across the entire planet. Join our journey.
                        </p>

                        <div className="flex space-x-5">
                            {[Twitter, Github, Linkedin, Instagram].map((Icon, i) => (
                                <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-slate-800/50 flex items-center justify-center hover:bg-accent hover:-translate-y-1 transition-all duration-300 border border-slate-700/50">
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
                        <div>
                            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-accent mb-8">Platform</h4>
                            <ul className="space-y-4 text-slate-400 font-bold text-sm">
                                <li><a href="#" className="hover:text-white transition-colors tracking-wide">Browse Apps</a></li>
                                <li><a href="#" className="hover:text-white transition-colors tracking-wide">Developer API</a></li>
                                <li><a href="#" className="hover:text-white transition-colors tracking-wide">Beta Access</a></li>
                                <li><a href="#" className="hover:text-white transition-colors tracking-wide">Enterprise</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-accent mb-8">Resources</h4>
                            <ul className="space-y-4 text-slate-400 font-bold text-sm">
                                <li><a href="#" className="hover:text-white transition-colors tracking-wide">Documentation</a></li>
                                <li><a href="#" className="hover:text-white transition-colors tracking-wide">Brand Kit</a></li>
                                <li><a href="#" className="hover:text-white transition-colors tracking-wide">Support Hub</a></li>
                                <li><a href="#" className="hover:text-white transition-colors tracking-wide">Privacy Center</a></li>
                            </ul>
                        </div>

                        <div className="col-span-2 md:col-span-1">
                            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-accent mb-8">Contact</h4>
                            <ul className="space-y-6 text-slate-400 font-bold text-sm">
                                <li className="flex items-center space-x-3">
                                    <Mail className="w-4 h-4 text-accent" />
                                    <span>hello@funtech.com</span>
                                </li>
                                <li className="flex items-center space-x-3">
                                    <MapPin className="w-4 h-4 text-accent" />
                                    <span>San Francisco, CA</span>
                                </li>
                                <li className="flex items-center space-x-3">
                                    <Phone className="w-4 h-4 text-accent" />
                                    <span>+1 (555) 000-111</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="pt-12 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center text-slate-500 font-black uppercase tracking-[0.25em] text-[10px]">
                    <div className="flex space-x-8 mb-8 md:mb-0">
                        <span>Privacy Policy</span>
                        <span>Terms of Service</span>
                        <span>Cookies</span>
                    </div>
                    <p>© 2024 FunTech Studio. Built for Excellence.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
