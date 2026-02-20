"use client";

import { motion } from "framer-motion";

const projects = [
    {
        title: "Fitmy",
        role: "Founder & Lead Engineer",
        impact: "Revolutionizing health through social fitness. Fitmy empowers users to stay active through community-driven challenges and real-time tracking.",
        tech: "Built with a combination of Next.js, Node, and React Native, successfully launched on both the Apple App Store and Google Play Store.",
        link: "#fitmy-deep-dive",
        image: "/fitmy-hero.png",
    },
    {
        title: "My Padi",
        role: "Founder & Architect",
        impact: "Bridging the gap between service providers and clients in Cameroon. My Padi has connected hundreds to tangible jobs in cleaning, cooking, and moving.",
        tech: "Powered by Supabase and Next.js, featuring a robust architecture for real-time service matching.",
        link: "#mypadi-deep-dive",
        image: "/padi-screens.PNG",
    }
];

export default function ImpactGallery() {
    return (
        <section id="impact" className="py-24 px-6 md:px-12 bg-black">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tighter">
                    Founder <span className="text-forest-green">Case Studies</span>
                </h2>
                <p className="text-zinc-400 mb-16 max-w-2xl text-lg">
                    Building the platforms that build communities. From health tech to job creation.
                </p>

                <div className="grid grid-cols-1 gap-16">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}
                        >
                            <div className="w-full md:w-1/2 group relative overflow-hidden rounded-2xl border border-white/10 aspect-video">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60" />
                            </div>

                            <div className="w-full md:w-1/2 space-y-6">
                                <div className="inline-block px-3 py-1 rounded-full bg-forest-green/10 text-forest-green text-xs font-bold uppercase tracking-widest border border-forest-green/20">
                                    {project.role}
                                </div>
                                <h3 className="text-3xl md:text-4xl font-bold">{project.title}</h3>
                                <p className="text-xl text-zinc-300 leading-relaxed font-medium">
                                    {project.impact}
                                </p>
                                <div className="p-6 rounded-2xl bg-zinc-900/50 border border-white/5 space-y-2">
                                    <h4 className="text-sm font-bold text-forest-green uppercase tracking-wider">The Challenge</h4>
                                    <p className="text-zinc-400 text-sm italic">
                                        {project.tech}
                                    </p>
                                </div>
                                <a
                                    href={project.link}
                                    className="inline-block text-sm font-bold border-b-2 border-forest-green pb-1 hover:text-forest-green transition-colors"
                                >
                                    View Full Case Study →
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
