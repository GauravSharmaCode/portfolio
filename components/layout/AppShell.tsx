"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import Script from "next/script";
import Header from "./Header";
import Footer from "./Footer";
import { scrollBehavior } from "../common/navigation";

declare global {
    interface Window {
        particlesJS?: {
            load: (tagId: string, path: string, callback?: () => void) => void;
        };
    }
}

function loadParticles() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.particlesJS?.load("particles-js", "/assets/particles.json");
}

export default function AppShell({ children }: { children: ReactNode }) {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        let frame = 0;
        const handleScroll = () => {
            if (frame) return;
            frame = window.requestAnimationFrame(() => {
                setScrollY(window.scrollY);
                frame = 0;
            });
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", handleScroll);
            if (frame) window.cancelAnimationFrame(frame);
        };
    }, []);

    useEffect(() => {
        loadParticles();
    }, []);

    return (
        <>
            <Script
                src="https://cdnjs.cloudflare.com/ajax/libs/particles.js/2.0.0/particles.min.js"
                integrity="sha512-Kef5sc7gfTacR7TZKelcrRs15ipf7+t+n7Zh6mKNJbmW+/RRdCW9nwfLn4YX0s2nO6Kv5Y2ChqgIakaC6PW09A=="
                crossOrigin="anonymous"
                referrerPolicy="no-referrer"
                strategy="afterInteractive"
                onLoad={loadParticles}
            />
            <div id="top" className="relative z-[1] mx-auto flex min-h-screen w-full max-w-[1400px] flex-col text-sm sm:text-base">
                <Header y={scrollY} />
                {children}
                <Footer />
                <div className={`fixed bottom-0 z-10 flex w-full p-6 sm:p-10 ${scrollY > 500 ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`}>
                    <button
                        type="button"
                        aria-label="Back to top"
                        onClick={() => window.scrollTo({ top: 0, behavior: scrollBehavior() })}
                        className="ml-auto grid aspect-square place-items-center rounded-full bg-slate-900 px-3 text-violet-400 hover:bg-slate-800 sm:px-4"
                    >
                        <i className="fa-solid fa-arrow-up" />
                    </button>
                </div>
            </div>
        </>
    );
}
