"use client";

import { followLink, openEnquiry } from "../common/navigation";

export default function IntroSection() {
    return (
        <section className="grid grid-cols-1 gap-10 py-8 sm:py-14 lg:grid-cols-2">
            <div className="flex flex-col gap-6 text-center md:gap-8 lg:justify-center lg:gap-10 lg:text-left">
                <p className="text-lg sm:text-xl md:text-2xl">Senior Software Engineer</p>
                <h1 className="text-4xl font-semibold sm:text-5xl md:text-6xl">
                    I build <span className="poppins text-violet-400">AI workflows</span> on the systems you already run.
                </h1>
                <p className="text-base sm:text-lg md:text-xl">
                    A team looks up the same record in three tools. An assistant needs approved data, not a copy of the database. I connect the workflow, <span className="text-violet-400">limit what it can reach</span>, and hand over how to run it.
                </p>
                <p className="text-base sm:text-lg md:text-xl">
                    I also find and fix hard-to-reproduce backend bugs, and build the APIs those systems depend on.
                </p>
                <div className="flex flex-col items-center gap-4 lg:items-start">
                    <a
                        className="glow-button px-6 py-3 text-base sm:text-lg md:text-xl"
                        href="?service=automation#contact"
                        onClick={(event) => {
                            event.preventDefault();
                            openEnquiry("automation");
                        }}
                    >
                        Describe your project &rarr;
                    </a>
                    <a
                        className="text-violet-400 duration-200 hover:text-violet-300"
                        href="#example"
                        onClick={(event) => {
                            event.preventDefault();
                            followLink("#example");
                        }}
                    >
                        See an AI project &rarr;
                    </a>
                </div>
            </div>
            <div className="relative grid place-items-center shadow-2xl">
                <img src="/images/profile.png" alt="Portrait of Gaurav Sharma" className="z-[2] max-h-[70vh] object-cover" />
            </div>
        </section>
    );
}
