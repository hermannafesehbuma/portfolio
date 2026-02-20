"use client";

import { motion } from "framer-motion";

export default function FitmyDeepDive() {
    const pillars = [
        {
            title: "Community-First Engagement",
            description: "A social feed where users share progress, post workout 'showreels,' and celebrate milestones."
        },
        {
            title: "Universal Accessibility",
            description: "Real-time synchronization between the iOS, Android, and Web platforms ensures your journey never skips a beat."
        },
        {
            title: "Accountability Circles",
            description: "Find 'fitness paddies' globally to stay motivated and disciplined through shared goals."
        },
        {
            title: "Visual Inspiration",
            description: "Leveraging high-quality video content to document the process, making fitness as much about the 'story' as the 'results.'"
        },
        {
            title: "Gym Management & Trainer Services",
            description: "Comprehensive tools for gyms to manage operations and for trainers to offer professional services directly to the community."
        }
    ];

    return (
        <section id="fitmy-deep-dive" className="py-24 px-6 md:px-12 bg-black border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row gap-16 items-start">
                    {/* Text Content */}
                    <div className="w-full md:w-1/2 space-y-12">
                        <div>
                            <div className="inline-block px-4 py-1.5 rounded-full border border-forest-green/30 bg-forest-green/5 text-forest-green text-xs font-bold tracking-[0.2em] uppercase mb-4">
                                The Flagship Product
                            </div>
                            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-tight">
                                Fitmy: The <span className="text-forest-green">Evolution</span> of Social Fitness
                            </h2>
                        </div>

                        <div className="space-y-6">
                            <h3 className="text-2xl font-bold border-l-4 border-forest-green pl-4">The Vision</h3>
                            <p className="text-zinc-400 text-lg leading-relaxed">
                                Fitmy is a multi-platform fitness ecosystem designed to bridge the gap between physical health and social connectivity. Born from the belief that fitness is more sustainable when shared, Fitmy transforms the solitary grind of a workout into a collective journey of growth, accountability, and inspiration.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            {pillars.map((pillar, index) => (
                                <div key={index} className="space-y-3">
                                    <h4 className="text-forest-green font-bold uppercase tracking-wide text-sm">{pillar.title}</h4>
                                    <p className="text-zinc-500 text-sm leading-relaxed">{pillar.description}</p>
                                </div>
                            ))}
                        </div>

                        <div className="pt-8 flex flex-wrap gap-4">
                            <a href="https://fitmyapp.com" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-white text-black font-bold rounded-2xl hover:bg-forest-green hover:text-white transition-all text-sm uppercase tracking-wider">
                                Visit fitmyapp.com
                            </a>
                            <div className="flex flex-wrap gap-4">
                                <a
                                    href="https://apps.apple.com/us/app/fitmy/id6754013858"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-6 py-4 rounded-2xl border border-white/10 flex items-center gap-3 opacity-70 hover:opacity-100 hover:border-forest-green/50 transition-all bg-zinc-900/50 group"
                                >
                                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white group-hover:fill-forest-green transition-colors"><path d="M17.05 20.28c-.96.95-2.04 1.9-3.26 1.9-.4 0-.78-.11-1.14-.26-.34-.14-.72-.21-1.11-.21s-.77.07-1.11.21c-.36.15-.74.26-1.14.26-1.22 0-2.3-1.04-3.26-1.9-2-1.92-3.41-5.46-3.41-8.54 0-3.26 2.06-5.02 4-5.02.6 0 1.25.17 1.76.38.38.15.8.23 1.25.23s.87-.08 1.25-.23c.51-.21 1.16-.38 1.76-.38 2.37 0 4.3 2.11 4.3 5.02 0 1.39-.31 2.82-.92 4.22-.4 1-.9 2.07-1.47 3.12zM12.03 7.25c-.15-2.23 1.66-4.07 3.51-4.04.24 2.25-1.92 4.23-3.51 4.04z" /></svg>
                                    <span className="text-xs font-bold text-white uppercase tracking-widest">Fitmy on iOS</span>
                                </a>
                                <a
                                    href="https://play.google.com/store/apps/details?id=com.fitmy.mobile"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-6 py-4 rounded-2xl border border-white/10 flex items-center gap-3 opacity-70 hover:opacity-100 hover:border-forest-green/50 transition-all bg-zinc-900/50 group"
                                >
                                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white group-hover:fill-forest-green transition-colors"><path d="M18.4 12c0 3.53-2.87 6.4-6.4 6.4s-6.4-2.87-6.4-6.4 2.87-6.4 6.4-6.4 6.4 2.87 6.4 6.4zm1.6 0c0-4.42-3.58-8-8-8s-8 3.58-8 8 3.58 8 8 8 8-3.58 8-8zM12 9l-3 3h2v3h2v-3h2l-3-3z" /></svg>
                                    <span className="text-xs font-bold text-white uppercase tracking-widest">Fitmy on Android</span>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Visual Showcase */}
                    <div className="w-full md:w-1/2 sticky top-24 space-y-6">
                        <div className="relative aspect-video bg-zinc-900 rounded-3xl border border-white/5 overflow-hidden group">
                            <img
                                src="/fitmy-hero.png"
                                alt="Fitmy Platform"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            <div className="absolute bottom-6 left-6">
                                <p className="text-white font-bold tracking-wider">FITMY HERO</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="relative aspect-square bg-zinc-900 rounded-3xl border border-white/5 overflow-hidden group">
                                <img
                                    src="/fitmy-trainers.png"
                                    alt="Fitmy Trainers"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all" />
                            </div>
                            <div className="relative aspect-square bg-zinc-900 rounded-3xl border border-white/5 overflow-hidden group">
                                <img
                                    src="/fitmy-track.png"
                                    alt="Fitmy Tracking"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all" />
                            </div>
                        </div>

                        {/* Floating Tech Badges */}
                        <div className="flex flex-wrap gap-3 pt-4">
                            <div className="px-4 py-2 bg-black/80 backdrop-blur-md rounded-2xl border border-white/10 flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-forest-green animate-pulse" />
                                <span className="text-xs font-bold text-white tracking-wider uppercase">Real-Time Sync</span>
                            </div>
                            <div className="px-4 py-2 bg-black/80 backdrop-blur-md rounded-2xl border border-white/10 flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-blue-400" />
                                <span className="text-xs font-bold text-white tracking-wider uppercase">Next.js & Node</span>
                            </div>
                            <div className="px-4 py-2 bg-black/80 backdrop-blur-md rounded-2xl border border-white/10 flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-red-400" />
                                <span className="text-xs font-bold text-white tracking-wider uppercase">React Native</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Technical Architecture Strip */}
                <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 p-12 rounded-[2.5rem] bg-zinc-950 border border-white/5">
                    <div className="space-y-4">
                        <h5 className="text-white font-black text-xl italic uppercase font-mono">01 Multi-Platform Core</h5>
                        <p className="text-zinc-500 text-sm">Built with Next.js, Node, and React Native to ensure native performance and perfect SEO across all screens.</p>
                    </div>
                    <div className="space-y-4">
                        <h5 className="text-white font-black text-xl italic uppercase font-mono">02 Pro Management</h5>
                        <p className="text-zinc-500 text-sm">Empowering gyms and trainers with tools for operations, service delivery, and community growth.</p>
                    </div>
                    <div className="space-y-4">
                        <h5 className="text-white font-black text-xl italic uppercase font-mono">03 Modern Sync</h5>
                        <p className="text-zinc-500 text-sm">Supabase provides a unified source of truth for real-time data sync and secure authentication.</p>
                    </div>
                </div>

                {/* Founder's Perspective */}
                <div className="mt-32 max-w-4xl mx-auto text-center border-t border-forest-green/20 pt-24">
                    <h3 className="text-3xl font-bold mb-8 italic">&quot;As a Software Engineer and Filmmaker, I designed Fitmy to be as visually stunning as it is technically robust... fostering a more connected, more disciplined community.&quot;</h3>
                    <div className="font-bold text-forest-green uppercase tracking-widest text-sm">— The Founder&apos;s Perspective</div>
                </div>
            </div>
        </section>
    );
}
