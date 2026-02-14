import React from 'react';
import AppCard from './AppCard';
import zenlistImg from '../assets/zenlist.png';
import fittrackImg from '../assets/fittrack.png';
import weatherwiseImg from '../assets/weatherwise.png';
import financeflowImg from '../assets/financeflow.png';
import reciperoverImg from '../assets/reciperover.png';
import mindnodeImg from '../assets/mindnode.png';

const apps = [
    {
        name: 'ZenList',
        tagline: 'Productivity',
        description: 'Transform your chaos into clarity. ZenList uses cognitive behavioral patterns to help you stay calm and productive throughout your busiest days.',
        image: zenlistImg,
        rating: '4.9',
        downloads: '500K+',
        playLink: '#',
    },
    {
        name: 'FitTrack Pro',
        tagline: 'Health & Fitness',
        description: 'The definitive AI coach in your pocket. Real-time form correction, personalized biometric tracking, and adaptive training programs.',
        image: fittrackImg,
        rating: '4.8',
        downloads: '1.2M+',
        playLink: '#',
    },
    {
        name: 'WeatherWise',
        tagline: 'Utility / Lifestyle',
        description: 'Breathtaking weather visuals powered by hyper-local neural forecasting. Experience the weather before you even step outside.',
        image: weatherwiseImg,
        rating: '4.7',
        downloads: '380K+',
        playLink: '#',
    },
    {
        name: 'FinanceFlow',
        tagline: 'Finance',
        description: 'Smarter wealth management for everyone. Intuitive budgeting, automated expense tracking, and deep insights into your financial health.',
        image: financeflowImg,
        rating: '4.9',
        downloads: '920K+',
        playLink: '#',
    },
    {
        name: 'RecipeRover',
        tagline: 'Food & Drink',
        description: 'Revolutionize your kitchen with AI. From pantry-based recipe generation to automated meal prep, cooking has never been this effortless.',
        image: reciperoverImg,
        rating: '4.6',
        downloads: '150K+',
        playLink: '#',
    },
    {
        name: 'MindNode',
        tagline: 'Wellness',
        description: 'Deep focus, engineered. Find your flow state with science-backed soundscapes and guided mindfulness practices designed for modern life.',
        image: mindnodeImg,
        rating: '4.9',
        downloads: '290K+',
        playLink: '#',
    },
];

const AppShowcase = () => {
    return (
        <section id="apps" className="py-32 bg-slate-50/50 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-slate-100 rounded-full blur-[150px] -z-10 translate-x-1/2 -translate-y-1/2" />

            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                    <div className="max-w-2xl">
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent mb-4 block">
                            The Collection
                        </span>
                        <h2 className="text-5xl md:text-6xl font-black text-primary leading-tight">
                            Crafted for every <br /> <span className="text-accent underline decoration-slate-200 underline-offset-[12px]">moment</span> of your day.
                        </h2>
                    </div>
                    <div className="pb-2">
                        <p className="text-slate-500 font-medium max-w-sm mb-6">
                            Our suite of applications is designed to seamlessly integrate into your lifestyle, enhancing productivity and wellbeing.
                        </p>
                        <div className="flex items-center space-x-6 text-primary font-black text-sm uppercase tracking-widest cursor-pointer group">
                            <span>View Full Catalog</span>
                            <div className="w-12 h-1 bg-primary/10 relative overflow-hidden">
                                <div className="absolute inset-0 bg-primary -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {apps.map((app, index) => (
                        <AppCard key={app.name} app={app} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AppShowcase;
