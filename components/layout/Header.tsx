'use client';

import { useState } from 'react';

interface Tab {
    name: string;
    link: string;
}

interface HeaderProps {
    y: number;
}

export default function Header({ y }: HeaderProps) {
    const tabs: Tab[] = [
        { name: "Projects", link: "#projects" },
        { name: "About me", link: "#about" },
        { name: "Blogs", link: "https://gauravs-blogs.onrender.com" }
    ];

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleNavClick = (link: string) => {
        setIsMenuOpen(false);
        if (link.startsWith("#")) {
            const target = document.querySelector(link);
            target?.scrollIntoView({ behavior: "smooth" });
            return;
        }

        window.open(link, "_blank", "noopener,noreferrer");
    };

    return (
        <header
            className={`sticky z-[10] top-0 duration-200 px-6 flex items-center justify-between border-b border-solid ${
                y > 0
                    ? "py-4 bg-slate-950 border-violet-950"
                    : "py-6 bg-transparent border-transparent"
            }`}
        >
            <h1 className="font-medium">
                <b className="font-bold poppins">Gaurav</b> <span>Sharma</span>
            </h1>
            <div className="sm:hidden">
                <button
                    type="button"
                    aria-label="Toggle navigation"
                    className="h-10 w-10 grid place-items-center rounded-full bg-slate-900 text-white hover:bg-slate-800 duration-200"
                    onClick={() => setIsMenuOpen((open) => !open)}
                >
                    <i className={`fa-solid ${isMenuOpen ? "fa-xmark" : "fa-bars"}`} />
                </button>
            </div>
            <div className="sm:flex items-center gap-4 hidden">
                {tabs.map((tab) => (
                    <a
                        key={tab.link}
                        href={tab.link}
                        className="duration-200 hover:text-violet-400"
                        target={tab.name === "Blogs" ? "_blank" : ""}
                        rel={tab.name === "Blogs" ? "noopener noreferrer" : ""}
                    >
                        <p>{tab.name}</p>
                    </a>
                ))}
                
                <a href="#contact">
                    <button
                        className="blueShadow relative overflow-hidden px-5 py-2 group rounded-full bg-white text-slate-950"
                    >
                        <div
                            className="absolute top-0 right-full w-full h-full bg-violet-400 opacity-20 group-hover:translate-x-full z-0 duration-200"
                        />
                        <h4 className="relative z-9">Get in touch</h4>
                    </button>
                </a>
            </div>
            {isMenuOpen && (
                <nav className="absolute left-0 top-full w-full border-b border-violet-950 bg-slate-950 sm:hidden">
                    <ul className="flex flex-col gap-2 px-6 py-4">
                        {tabs.map((tab) => (
                            <li key={tab.link}>
                                <button
                                    type="button"
                                    className="w-full text-left py-2 duration-200 hover:text-violet-400"
                                    onClick={() => handleNavClick(tab.link)}
                                >
                                    {tab.name}
                                </button>
                            </li>
                        ))}
                        <li>
                            <a
                                href="#contact"
                                className="block w-full text-center rounded-full bg-white px-5 py-2 text-slate-950 duration-200 hover:bg-violet-200"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Get in touch
                            </a>
                        </li>
                    </ul>
                </nav>
            )}
        </header>
    );
}
