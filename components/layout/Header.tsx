"use client";

import { useState } from "react";

interface Tab {
    name: string;
    link: string;
}

const tabs: Tab[] = [
    { name: "Services", link: "#services" },
    { name: "Work", link: "#projects" },
    { name: "About", link: "#about" },
];

export default function Header({ y }: { y: number }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleNavClick = (link: string) => {
        setIsMenuOpen(false);
        document.querySelector(link)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <header
            className={`sticky top-0 z-20 border-b px-4 duration-200 sm:px-6 ${
                y > 0
                    ? "border-slate-800 bg-slate-950/95 py-3 backdrop-blur"
                    : "border-transparent bg-transparent py-5"
            }`}
        >
            <div className="flex items-center justify-between gap-4">
                <a href="#top" className="rounded-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300">
                    Gaurav Sharma
                </a>
                <button
                    type="button"
                    className="grid h-11 min-w-11 place-items-center rounded-md border border-slate-700 px-3 md:hidden"
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-navigation"
                    onClick={() => setIsMenuOpen((open) => !open)}
                >
                    {isMenuOpen ? "Close" : "Menu"}
                </button>
                <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
                    {tabs.map((tab) => (
                        <a key={tab.link} className="nav-link" href={tab.link}>
                            {tab.name}
                        </a>
                    ))}
                    <a className="primary-action px-4 py-2" href="#contact">
                        Describe your project
                    </a>
                </nav>
            </div>
            {isMenuOpen && (
                <nav id="mobile-navigation" className="mt-3 grid gap-2 border-t border-slate-800 py-3 md:hidden" aria-label="Mobile">
                    {tabs.map((tab) => (
                        <button key={tab.link} type="button" className="rounded-md px-2 py-3 text-left hover:bg-slate-900" onClick={() => handleNavClick(tab.link)}>
                            {tab.name}
                        </button>
                    ))}
                    <a className="primary-action mt-1" href="#contact" onClick={() => setIsMenuOpen(false)}>
                        Describe your project
                    </a>
                </nav>
            )}
        </header>
    );
}
