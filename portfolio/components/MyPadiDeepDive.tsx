"use client";

import { motion } from "framer-motion";

export default function MyPadiDeepDive() {
    const features = [
        {
            title: "Diverse Service Categories",
            description: "A comprehensive directory covering Personal Shopping, Moving, Logistics, Home Cleaning, and Professional Cooking."
        },
        {
            title: "Vetted Service Providers",
            description: "Ensuring every 'Padi' on the platform is verified and capable of delivering excellent, trustworthy results."
        },
        {
            title: "Seamless Booking & Communication",
            description: "An intuitive interface that allows clients to find, book, and communicate with service providers in real-time."
        },
        {
            title: "Reliability & Transparency",
            description: "Documented and safe transaction experiences for both the client and the provider."
        }
    ];

    return (
        <section id="mypadi-deep-dive" className="py-24 px-6 md:px-12 bg-zinc-950 border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row-reverse gap-16 items-start">
                    {/* Text Content */}
                    <div className="w-full md:w-1/2 space-y-12">
                        <div>
                            <div className="inline-block px-4 py-1.5 rounded-full border border-forest-green/30 bg-forest-green/5 text-forest-green text-xs font-bold tracking-[0.2em] uppercase mb-4">
                                The Social Utility
                            </div>
                            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-tight">
                                My Padi: Empowering the <span className="text-forest-green">Local</span> Service Economy
                            </h2>
                        </div>

                        <div className="space-y-6">
                            <h3 className="text-2xl font-bold border-l-4 border-forest-green pl-4">The Vision</h3>
                            <p className="text-zinc-400 text-lg leading-relaxed">
                                My Padi is a professional service marketplace designed to bridge the gap between skilled service providers and the people who need them. We formalize the "informal" economy, providing a secure, transparent, and efficient platform for high-quality service exchange.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            {features.map((feature, index) => (
                                <div key={index} className="space-y-3">
                                    <h4 className="text-forest-green font-bold uppercase tracking-wide text-sm">{feature.title}</h4>
                                    <p className="text-zinc-500 text-sm leading-relaxed">{feature.description}</p>
                                </div>
                            ))}
                        </div>

                        <div className="pt-8">
                            <div className="flex items-center gap-6 p-6 rounded-3xl bg-black border border-white/5">
                                <div className="w-12 h-12 rounded-full bg-forest-green/20 flex items-center justify-center flex-shrink-0">
                                    <svg className="w-6 h-6 text-forest-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-white font-bold">Mission-Driven</h4>
                                    <p className="text-zinc-500 text-sm italic">Creating jobs and putting money into the pockets of local entrepreneurs.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Visual Showcase */}
                    <div className="w-full md:w-1/2 sticky top-24 space-y-6">
                        <div className="relative aspect-[4/3] bg-black rounded-3xl border border-white/5 overflow-hidden group">
                            <img
                                src="/padi-screens.PNG"
                                alt="My Padi Mobile Interface"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                            <div className="absolute bottom-6 left-6">
                                <p className="text-white font-bold tracking-wider uppercase text-xs">Mobile Application Hub</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="relative aspect-[9/16] bg-black rounded-3xl border border-white/5 overflow-hidden group">
                                <img
                                    src="/padi-map.png"
                                    alt="My Padi Map Interface"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all" />
                            </div>
                            <div className="relative aspect-[9/16] bg-black rounded-3xl border border-white/10 overflow-hidden group">
                                <img
                                    src="/padi dasahboard.png"
                                    alt="My Padi Dashboard"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Technical Architecture Strip */}
                <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 p-12 rounded-[2.5rem] bg-black border border-white/5">
                    <div className="space-y-4">
                        <h5 className="text-white font-black text-xl italic uppercase font-mono">01 Full-Stack Precision</h5>
                        <p className="text-zinc-500 text-sm">Built with Next.js for high visibility and SEO, ensuring fast discovery for local service providers.</p>
                    </div>
                    <div className="space-y-4">
                        <h5 className="text-white font-black text-xl italic uppercase font-mono">02 Complex Data</h5>
                        <p className="text-zinc-500 text-sm">Supabase handles relational mapping between clients, padis, and bookings with secure auth.</p>
                    </div>
                    <div className="space-y-4">
                        <h5 className="text-white font-black text-xl italic uppercase font-mono">03 Modular Growth</h5>
                        <p className="text-zinc-500 text-sm">A scalable architecture allowing for rapid addition of new categories and regional expansion.</p>
                    </div>
                </div>

                {/* Founder's Perspective */}
                <div className="mt-32 max-w-4xl mx-auto text-center border-t border-forest-green/20 pt-24">
                    <h3 className="text-3xl font-bold mb-8 italic">&quot;Inspiration for My Padi came from a desire to solve everyday logistical challenges while addressing unemployment. It's a social utility that puts money into the pockets of hardworking people.&quot;</h3>
                    <div className="font-bold text-forest-green uppercase tracking-widest text-sm">— The Founder&apos;s Perspective</div>
                </div>
            </div>
        </section>
    );
}
