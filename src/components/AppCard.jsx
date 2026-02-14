import React from 'react';
import { motion } from 'framer-motion';
import { Star, ArrowRight, Play } from 'lucide-react';

const AppCard = ({ app, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group relative"
        >
            <div className="bg-white rounded-[2.5rem] p-6 shadow-2xl shadow-slate-200/50 border border-slate-100 h-full flex flex-col transition-all duration-500 hover:shadow-accent/20 hover:-translate-y-2">
                {/* App Image Container */}
                <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden mb-8 bg-slate-50 border border-slate-100">
                    <img
                        src={app.image}
                        alt={app.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                        <button className="bg-white text-primary p-4 rounded-full shadow-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                            <Play className="w-5 h-5 fill-current" />
                        </button>
                    </div>

                    <div className="absolute top-4 right-4 glass px-3 py-1.5 rounded-full flex items-center space-x-1">
                        <Star className="w-3.5 h-3.5 text-yellow-500 fill-current" />
                        <span className="text-sm font-black text-primary">{app.rating}</span>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-grow">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">
                            {app.tagline}
                        </span>
                        <span className="text-xs font-bold text-slate-400">
                            {app.downloads} downloads
                        </span>
                    </div>

                    <h3 className="text-3xl font-black text-primary mb-4 tracking-tight">
                        {app.name}
                    </h3>

                    <p className="text-slate-500 font-medium leading-relaxed mb-8 h-20 line-clamp-3">
                        {app.description}
                    </p>
                </div>

                {/* Action Button */}
                <a
                    href={app.playLink}
                    className="flex items-center justify-between group/btn py-4 border-t border-slate-100 hover:text-accent transition-colors"
                >
                    <span className="font-black uppercase tracking-widest text-xs">Explore Features</span>
                    <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center group-hover/btn:border-accent group-hover/btn:bg-accent group-hover/btn:text-white transition-all">
                        <ArrowRight className="w-4 h-4" />
                    </div>
                </a>
            </div>
        </motion.div>
    );
};

export default AppCard;
