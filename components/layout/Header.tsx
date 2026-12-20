"use client";

import { useEffect, useState } from "react";
import { followLink, openEnquiry, scrollToSection } from "../common/navigation";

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

    useEffect(() => {
        const onPopState = () => {
            const id = window.location.hash.replace(/^#/, "").split("?")[0];
            if (id) {
                scrollToSection(id);
                return;
            }
            window.scrollTo({ top: 0, behavior: "auto" });
        };
        window.addEventListener("popstate", onPopState);
        return () => window.removeEventListener("popstate", onPopState);
    }, []);

    const handleNavClick = (event: { preventDefault: () => void }, link: string) => {
        event.preventDefault();
        setIsMenuOpen(false);
        followLink(link);
    };

    return (
        <header
            className={`sticky top-0 z-10 flex items-center justify-between border-b border-solid px-4 duration-200 sm:px-6 ${
                y > 0 ? "border-violet-950 bg-slate-950 py-4" : "border-transparent bg-transparent py-6"
            }`}
        >
            <a
                href="#top"
                className="rounded-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
                onClick={(event) => handleNavClick(event, "#top")}
            >
                <b className="poppins font-bold">Gaurav</b> Sharma
            </a>
            <button
                type="button"
                aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-navigation"
                className="grid h-10 w-10 place-items-center rounded-full bg-slate-900 text-white duration-200 hover:bg-slate-800 md:hidden"
                onClick={() => setIsMenuOpen((open) => !open)}
            >
                <i className={`fa-solid ${isMenuOpen ? "fa-xmark" : "fa-bars"}`} />
            </button>
            <nav className="hidden items-center gap-4 md:flex" aria-label="Primary">
                {tabs.map((tab) => (
                    <a key={tab.link} href={tab.link} className="duration-200 hover:text-violet-400" onClick={(event) => handleNavClick(event, tab.link)}>
                        {tab.name}
                    </a>
                ))}
                <a
                    className="glow-button px-5 py-2"
                    href="?service=automation#contact"
                    onClick={(event) => {
                        event.preventDefault();
                        setIsMenuOpen(false);
                        openEnquiry("automation");
                    }}
                >
                    Describe your project
                </a>
            </nav>
            {isMenuOpen && (
                <nav id="mobile-navigation" className="absolute left-0 top-full w-full border-b border-violet-950 bg-slate-950 md:hidden" aria-label="Mobile">
                    <ul className="flex flex-col gap-2 px-6 py-4">
                        {tabs.map((tab) => (
                            <li key={tab.link}>
                                <a href={tab.link} className="block w-full py-2 text-left duration-200 hover:text-violet-400" onClick={(event) => handleNavClick(event, tab.link)}>
                                    {tab.name}
                                </a>
                            </li>
                        ))}
                        <li>
                            <a
                                className="glow-button mt-1 w-full px-5 py-2"
                                href="?service=automation#contact"
                                onClick={(event) => {
                                    event.preventDefault();
                                    setIsMenuOpen(false);
                                    openEnquiry("automation");
                                }}
                            >
                                Describe your project
                            </a>
                        </li>
                    </ul>
                </nav>
            )}
        </header>
    );
}
