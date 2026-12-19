import EventDiagram from "../common/EventDiagram";

export default function IntroSection() {
    return (
        <section className="grid items-center gap-10 py-8 sm:py-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:gap-16">
            <div className="flex flex-col gap-6 text-center lg:text-left">
                <p className="text-sm font-medium uppercase tracking-[0.16em] text-violet-300">
                    Gaurav Sharma · Senior Software Engineer
                </p>
                <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                    I find and fix hard-to-reproduce backend bugs.
                </h1>
                <p className="mx-auto max-w-2xl text-base leading-7 text-slate-300 sm:text-lg lg:mx-0">
                    An API times out only some of the time. A background job runs twice. Two systems disagree about an order. I trace what happened, explain the cause, and test the fix.
                </p>
                <p className="mx-auto max-w-2xl text-base leading-7 text-slate-300 sm:text-lg lg:mx-0">
                    I also build APIs, connect business tools, and automate repetitive work.
                </p>
                <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                    <a className="primary-action" href="#contact">
                        Describe your project
                    </a>
                    <a className="secondary-action" href="#example">
                        See a debugging example
                    </a>
                </div>
            </div>
            <EventDiagram compact />
        </section>
    );
}
