"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 ${scrolled ? "bg-black/60 backdrop-blur-md border-b border-forest-green/20" : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <Link href="/" className="text-2xl font-bold tracking-tighter text-white group">
                    HERMANN<span className="text-forest-green">.</span>
                </Link>
                <div className="hidden md:flex gap-8 items-center">
                    <Link href="#impact" className="text-sm font-medium hover:text-forest-green transition-colors">Impact</Link>
                    <Link href="#stack" className="text-sm font-medium hover:text-forest-green transition-colors">Stack</Link>
                    <Link href="#milestones" className="text-sm font-medium hover:text-forest-green transition-colors">Milestones</Link>
                    <Link
                        href="#contact"
                        className="px-5 py-2 glass rounded-full text-sm font-semibold bg-forest-green hover:bg-forest-green-muted transition-all"
                    >
                        Connect
                    </Link>
                </div>
            </div>
        </nav>
    );
}
