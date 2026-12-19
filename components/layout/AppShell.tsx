"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";

export default function AppShell({ children }: { children: ReactNode }) {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div id="top" className="relative z-[1] mx-auto flex min-h-screen w-full max-w-6xl flex-col">
            <Header y={scrollY} />
            {children}
            <Footer />
            <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className={`fixed bottom-4 right-4 z-20 rounded-full border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-violet-200 shadow-lg ${
                    scrollY > 500 ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
            >
                Back to top
            </button>
        </div>
    );
}
