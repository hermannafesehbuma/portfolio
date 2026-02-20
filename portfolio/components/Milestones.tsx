"use client";

const milestones = [
    {
        year: "UPCOMING (SEPT 2026)",
        title: "Data Science & Statistics Transition",
        description: "Deepening technical expertise to leverage data for community growth and intelligent systems.",
        current: true
    },
    {
        year: "2026",
        title: "Founded My Padi",
        description: "Launched the leading platform bridging the gap between service providers and clients in Cameroon.",
    },
    {
        year: "2025",
        title: "Launched Fitmy on Play Store",
        description: "Successfully navigated complex testing and social fitness integration for global release.",
    },
    {
        year: "2023",
        title: "BTech in Computer Engineering",
        description: "Graduated from the University of Bamenda, fueled by a desire to see technology create tangible jobs.",
    }
];

export default function Milestones() {
    return (
        <section id="milestones" className="py-24 px-6 md:px-12 bg-black overflow-hidden">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold mb-20 tracking-tighter text-center">
                    Proof of <span className="text-forest-green">Growth</span>
                </h2>

                <div className="relative border-l border-forest-green/20 ml-4 md:ml-0 md:left-1/2">
                    {milestones.map((ms, index) => (
                        <div key={index} className="mb-12 relative">
                            {/* Dot */}
                            <div className={`absolute -left-[9px] w-4 h-4 rounded-full border-4 border-black ${ms.current ? 'bg-forest-green shadow-[0_0_15px_#228B22]' : 'bg-zinc-800'}`} />

                            <div className={`ml-8 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right md:-translate-x-full' : 'md:pl-12 md:text-left'} transition-all duration-500`}>
                                <span className={`text-xs font-black p-1 px-2 rounded ${ms.current ? 'bg-forest-green text-black' : 'text-forest-green'}`}>
                                    {ms.year}
                                </span>
                                <h3 className="text-2xl font-bold mt-2 mb-2">{ms.title}</h3>
                                <p className="text-zinc-500 text-sm leading-relaxed max-w-md">
                                    {ms.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
