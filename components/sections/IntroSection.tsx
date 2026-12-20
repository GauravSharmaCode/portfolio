export default function IntroSection() {
    return (
        <section className="grid grid-cols-1 gap-10 py-8 sm:py-14 lg:grid-cols-2">
            <div className="flex flex-col gap-6 text-center md:gap-8 lg:justify-center lg:gap-10 lg:text-left">
                <p className="text-lg sm:text-xl md:text-2xl">Senior Software Engineer</p>
                <h1 className="text-4xl font-semibold sm:text-5xl md:text-6xl">
                    I find and fix <span className="poppins text-violet-400">hard-to-reproduce</span> backend bugs.
                </h1>
                <p className="text-base sm:text-lg md:text-xl">
                    An API times out only some of the time. A background job runs twice. Two systems disagree about an order. I trace what happened, explain the cause, and <span className="text-violet-400">test the fix</span>.
                </p>
                <p className="text-base sm:text-lg md:text-xl">
                    I also build APIs, connect business tools, and automate repetitive work.
                </p>
                <div className="flex flex-col items-center gap-4 lg:items-start">
                    <a className="glow-button px-6 py-3 text-base sm:text-lg md:text-xl" href="#contact">
                        Describe your project &rarr;
                    </a>
                    <a className="text-violet-400 duration-200 hover:text-violet-300" href="#example">
                        See a debugging example &rarr;
                    </a>
                </div>
            </div>
            <div className="relative grid place-items-center shadow-2xl">
                <img src="/images/profile.png" alt="Portrait of Gaurav Sharma" className="z-[2] max-h-[70vh] object-cover" />
            </div>
        </section>
    );
}
