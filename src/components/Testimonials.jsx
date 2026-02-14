import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
    {
        text: "FunTech Studio is the Apple of Android. Their apps are not just tools; they are masterclasses in UX and performance.",
        author: "Alex Rivers",
        role: "Senior Product Designer",
        avatar: "AR"
    },
    {
        text: "I have used dozens of todo apps, but ZenList is the only one that actually stuck. It is incredibly intuitive.",
        author: "Sarah Chen",
        role: "Tech Journalist",
        avatar: "SC"
    },
    {
        text: "The performance on budget devices is mind-blowing. They really care about the engineering detail.",
        author: "Marcus Thorne",
        role: "Android Developer",
        avatar: "MT"
    }
];

const Testimonials = () => {
    return (
        <section className="py-32 bg-slate-50 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-24">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent mb-4 block">
                        User Voice
                    </span>
                    <h2 className="text-5xl md:text-6xl font-black text-primary">
                        Loved by <span className="text-accent italic">millions</span> worldwide.
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: i * 0.1 }}
                            className="glass p-10 rounded-[3rem] relative flex flex-col justify-between group hover:shadow-2xl transition-all duration-500"
                        >
                            <Quote className="absolute top-8 right-8 w-12 h-12 text-slate-100 group-hover:text-accent/10 transition-colors" />
                            <p className="text-xl text-primary font-medium leading-relaxed mb-12 relative z-10 italic">
                                "{t.text}"
                            </p>
                            <div className="flex items-center space-x-4">
                                <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center font-black text-lg">
                                    {t.avatar}
                                </div>
                                <div>
                                    <div className="text-primary font-black tracking-tight">{t.author}</div>
                                    <div className="text-xs font-black uppercase tracking-widest text-slate-400">{t.role}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
