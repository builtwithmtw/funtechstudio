import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Heart, Globe, Settings, Terminal } from 'lucide-react';

const stats = [
    { label: 'Total Downloads', value: '4.5M+' },
    { label: 'Active Users', value: '1.2M+' },
    { label: 'App Store Rating', value: '4.9/5' },
    { label: 'Countries Covered', value: '120+' },
];

const features = [
    {
        icon: <Zap className="w-6 h-6" />,
        title: 'Atomic Performance',
        description: 'We optimize every millisecond. Our apps launch instantly and respond at the speed of thought.',
        color: 'bg-amber-500',
    },
    {
        icon: <Shield className="w-6 h-6" />,
        title: 'Military Encryption',
        description: 'Privacy is not a feature, it is our core values. Your data stays Yours, end to end.',
        color: 'bg-blue-600',
    },
    {
        icon: <Terminal className="w-6 h-6" />,
        title: 'Clean Architecture',
        description: 'We follow rigorous engineering standards to ensure stability and future-proof scalability.',
        color: 'bg-emerald-600',
    },
    {
        icon: <Settings className="w-6 h-6" />,
        title: 'Deep Customization',
        description: 'Adaptive interfaces that learn from your habits and adjust to your specific needs.',
        color: 'bg-purple-600',
    },
];

const Features = () => {
    return (
        <section id="features" className="py-32 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                {/* Statistics Bar */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-32 p-12 glass rounded-[3rem]">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center group">
                            <div className="text-4xl md:text-5xl font-black text-primary mb-2 group-hover:scale-110 transition-transform duration-500">
                                {stat.value}
                            </div>
                            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="grid lg:grid-cols-2 gap-24 items-center">
                    <div>
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent mb-4 block">
                            Core Principles
                        </span>
                        <h2 className="text-5xl md:text-6xl font-black text-primary mb-10 leading-[1.1]">
                            Engineering excellence <br /> for the <span className="text-accent underline decoration-slate-100 underline-offset-8">modern</span> user.
                        </h2>
                        <p className="text-xl text-slate-500 font-medium mb-16 max-w-xl leading-relaxed">
                            We do not compromise on quality. Our development process merges advanced analytics with human-centered design to create unmatched experiences.
                        </p>

                        <div className="space-y-10">
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-start space-x-6 group">
                                    <div className={`${feature.color} p-4 rounded-2xl text-white shadow-lg group-hover:rotate-6 transition-transform`}>
                                        {feature.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black text-primary mb-2 tracking-tight group-hover:text-accent transition-colors">
                                            {feature.title}
                                        </h3>
                                        <p className="text-slate-500 font-medium leading-relaxed">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <div className="aspect-[4/5] rounded-[4rem] bg-slate-900 overflow-hidden shadow-2xl relative group">
                            <div className="absolute inset-x-0 top-0 h-1 hidden group-hover:block bg-gradient-to-r from-transparent via-accent to-transparent animate-shimmer" />
                            <div className="p-12 h-full flex flex-col justify-center text-center">
                                <div className="w-24 h-24 bg-accent/20 rounded-3xl mx-auto mb-12 flex items-center justify-center">
                                    <Globe className="w-12 h-12 text-accent animate-pulse" />
                                </div>
                                <h3 className="text-4xl font-black text-white mb-6">Global Scale.</h3>
                                <p className="text-slate-400 text-lg leading-relaxed font-medium">
                                    Our infrastructure supports millions of concurrent requests across 12 data centers worldwide.
                                </p>
                            </div>
                            {/* Abstract grid lines */}
                            <div className="absolute inset-0 opacity-10 pointer-events-none"
                                style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}
                            />
                        </div>

                        {/* Decal badge */}
                        <div className="absolute -bottom-10 -right-10 glass p-8 rounded-[2.5rem] shadow-2xl border-white/50 backdrop-blur-2xl">
                            <div className="flex items-center space-x-4">
                                <div className="bg-emerald-100 p-3 rounded-xl">
                                    <Heart className="w-6 h-6 text-emerald-600 fill-current" />
                                </div>
                                <div>
                                    <div className="text-2xl font-black text-primary leading-none mb-1">98%</div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Satisfaction</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
