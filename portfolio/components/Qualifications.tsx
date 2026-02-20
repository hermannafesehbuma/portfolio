"use client";

import { motion } from "framer-motion";

const qualifications = [
    {
        category: "Academic",
        items: [
            { title: "BTECH in Computer Engineering", issuer: "University of Bamenda" }
        ]
    },
    {
        category: "Certifications",
        items: [
            { title: "React & React Native Mastery", issuer: "Udemy" },
            { title: "Next Intelligence (Next JS & TS)", issuer: "Udemy" },
            { title: "JavaScript Algorithms & Logic", issuer: "Udemy" },
            { title: "IELTS Academic Proficiency", issuer: "British Council" }
        ]
    },
    {
        category: "Professional Training",
        items: [
            { title: "VBA & Office Automation", issuer: "Afritech Learning" },
            { title: "Computer Maintenance & Hardware", issuer: "B & B Computers" }
        ]
    }
];

const softSkills = ["Communication", "Leadership", "Teamwork", "Problem Solving"];
const languages = [
    { name: "English", level: "Fluent" },
    { name: "French", level: "Basics" }
];

export default function Qualifications() {
    return (
        <section id="qualifications" className="py-24 px-6 md:px-12 bg-black border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Education & Certs */}
                    <div className="lg:col-span-2 space-y-12">
                        <h2 className="text-4xl font-black tracking-tighter uppercase italic text-forest-green">
                            Foundations <span className="text-white">& Expertise</span>
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {qualifications.map((q, idx) => (
                                <div key={idx} className="space-y-6">
                                    <h3 className="text-xs font-bold tracking-[0.3em] uppercase text-zinc-500 border-b border-white/10 pb-2">
                                        {q.category}
                                    </h3>
                                    <div className="space-y-4">
                                        {q.items.map((item, i) => (
                                            <div key={i} className="group">
                                                <h4 className="text-lg font-bold text-zinc-200 group-hover:text-forest-green transition-colors">
                                                    {item.title}
                                                </h4>
                                                <p className="text-zinc-500 text-sm">{item.issuer}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Skills & Languages */}
                    <div className="bg-zinc-950 p-8 md:p-12 rounded-[2.5rem] border border-white/5 space-y-12">
                        <div>
                            <h3 className="text-xs font-bold tracking-[0.3em] uppercase text-forest-green mb-8">Soft Skills</h3>
                            <div className="flex flex-wrap gap-2">
                                {softSkills.map(skill => (
                                    <span key={skill} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-medium">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-xs font-bold tracking-[0.3em] uppercase text-forest-green mb-8">Languages</h3>
                            <div className="space-y-4">
                                {languages.map(lang => (
                                    <div key={lang.name} className="flex justify-between items-center group">
                                        <span className="font-bold text-zinc-300 group-hover:text-white transition-colors">{lang.name}</span>
                                        <span className="text-xs font-black uppercase tracking-widest text-forest-green px-3 py-1 bg-forest-green/10 rounded-full border border-forest-green/20">
                                            {lang.level}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
