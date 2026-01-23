export default function IntroSection() {
    return (
        <section
            id="introPage"
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 py-8 sm:py-14"
        >
            <div className="flex flex-col lg:justify-center text-center lg:text-left gap-6 md:gap-8 lg:gap-10">
                <h2 className="font-semibold text-4xl sm:text-5xl md:text-6xl">
                    Hi! I&apos;m <span className="poppins text-violet-400">Gaurav</span> Sharma
                    <br />Software
                    <span className="poppins text-violet-400"> Engineer</span>
                </h2>
                <p className="text-base sm:text-lg md:text-xl">
                    I build web applications with a strong focus on <span className="text-violet-400">backend reliability</span>,
                    system behavior, and clean architecture. My primary stack includes Node.js, Express,
                    PostgreSQL, MongoDB, and modern frontend frameworks like Next.js or React.
                </p>
                <p className="text-base sm:text-lg md:text-xl">
                    If you’re working on a problem that needs <span className="text-violet-400">clarity, scale, or stability</span>,
                    I’d be glad to help.
                </p>
                <button
                    className="blueShadow mx-auto lg:mr-auto lg:ml-0 text-base sm:text-lg md:text-xl poppins relative overflow-hidden px-6 py-3 group rounded-full bg-white text-slate-950"
                >
                    <a href="#contact">
                        <div className="absolute top-0 right-full w-full h-full bg-violet-400 opacity-20 group-hover:translate-x-full z-0 duration-200" />
                        <h4 className="relative z-9">Get in touch &rarr;</h4>
                    </a>
                </button>
            </div>
            <div className="relative shadow-2xl grid place-items-center">
                <img
                    src={"/images/profile.png"}
                    alt="Zetane Engine"
                    className="object-cover z-[2] max-h-[70vh]"
                />
            </div>
        </section>
    );
}
