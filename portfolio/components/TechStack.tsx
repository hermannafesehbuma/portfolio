"use client";

export default function TechStack() {
    const engineering = ["React", "Next.js", "React Native", "Tailwind CSS", "Supabase"];
    const creative = ["Premiere Pro", "After Effects", "DaVinci Resolve", "Color Grading", "Motion Graphics"];

    return (
        <section id="stack" className="py-24 px-6 md:px-12 bg-zinc-950">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold mb-16 tracking-tighter text-center">
                    The <span className="text-forest-green">Stack</span>
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-white">
                    {/* Engineering Grid */}
                    <div className="p-8 md:p-12 rounded-[2rem] bg-gradient-to-br from-zinc-900 to-black border border-white/5 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8">
                            <div className="w-16 h-16 rounded-full bg-forest-green/20 flex items-center justify-center border border-forest-green/30 group-hover:scale-110 transition-transform">
                                <code className="text-forest-green font-bold text-xl">&lt;/&gt;</code>
                            </div>
                        </div>

                        <h3 className="text-3xl font-bold mb-4">Engineering</h3>
                        <p className="text-zinc-400 mb-8 max-w-sm">
                            Computer Engineering BTech from University of Bamenda. Building scalable architectures and fluid mobile experiences.
                        </p>

                        <div className="flex flex-wrap gap-3">
                            {engineering.map((item) => (
                                <span key={item} className="px-5 py-2 rounded-full border border-white/10 bg-white/5 text-sm font-medium hover:border-forest-green/50 hover:bg-forest-green/5 transition-all cursor-default">
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Creative Grid */}
                    <div className="p-8 md:p-12 rounded-[3rem] bg-gradient-to-br from-forest-green/10 via-zinc-900 to-black border border-forest-green/20 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-20">
                            <svg className="w-24 h-24 text-forest-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                        </div>

                        <h3 className="text-3xl font-bold mb-4">Creative</h3>
                        <p className="text-zinc-400 mb-8 max-w-sm">
                            Cinematic storytelling and professional video production. Specializing in high-end visuals and advanced color grading for maximum impact.
                        </p>

                        <div className="flex flex-wrap gap-3">
                            {creative.map((item) => (
                                <span key={item} className="px-5 py-2 rounded-full border border-forest-green/20 bg-forest-green/5 text-sm font-medium hover:bg-forest-green/20 transition-all cursor-default">
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
