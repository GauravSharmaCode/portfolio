"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import Script from "next/script";
import Header from "./Header";
import Footer from "./Footer";

interface AppShellProps {
    children: ReactNode;
}

declare global {
    interface Window {
        particlesJS?: {
            load: (tagId: string, path: string, callback?: () => void) => void;
        };
    }
}

export default function AppShell({ children }: AppShellProps) {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (window.particlesJS) {
            window.particlesJS.load("particles-js", "/assets/particles.json");
        }
    }, []);

    const goTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

    return (
        <>
            <Script
                src="https://cdnjs.cloudflare.com/ajax/libs/particles.js/2.0.0/particles.min.js"
                integrity="sha512-Kef5sc7gfTacR7TZKelcrRs15ipf7+t+n7Zh6mKNJbmW+/RRdCW9nwfLn4YX0s2nO6Kv5Y2ChqgIakaC6PW09A=="
                crossOrigin="anonymous"
                referrerPolicy="no-referrer"
                strategy="beforeInteractive"
                onLoad={() => {
                    if (window.particlesJS) {
                        window.particlesJS.load("particles-js", "/assets/particles.json");
                    }
                }}
            />
            <div style={{ display: "contents" }} className="relative z-[1]">
                <div className="container relative flex flex-col max-w-[1400px] mx-auto w-full text-sm sm:text-base min-h-screen">
                    <div
                        className={`fixed bottom-0 w-full duration-200 flex p-10 z-[10] ${
                            scrollY > 0
                                ? "opacity-100 pointer-events-auto"
                                : "pointer-events-none opacity-0"
                        }`}
                    >
                        <button
                            type="button"
                            onClick={goTop}
                            className="ml-auto rounded-full bg-slate-900 text-violet-400 px-3 sm:px-4 hover:bg-slate-800 cursor-pointer aspect-square grid place-items-center"
                        >
                            <i className="fa-solid fa-arrow-up" />
                        </button>
                    </div>
                    <Header y={scrollY} />
                    {children}
                    <Footer />
                </div>
            </div>
        </>
    );
}
