import { processSteps } from "../../data/content";

export default function ProcessSection() {
    return (
        <section id="process" className="flex flex-col gap-16 py-20 lg:gap-24 lg:py-32">
            <div className="flex flex-col gap-2 text-center">
                <p className="text-lg sm:text-xl md:text-2xl">How an engagement works</p>
                <h2 className="text-3xl font-semibold sm:text-4xl md:text-5xl">
                    Scope, cost, and <span className="poppins text-violet-400">verification</span> come before surprises.
                </h2>
            </div>
            <ol className="mx-auto flex w-full max-w-[800px] flex-col gap-12">
                {processSteps.map((step, index) => (
                    <li key={step.name} className="flex gap-6 sm:gap-8">
                        <p className="poppins text-4xl font-semibold text-slate-500 sm:text-5xl md:text-6xl">0{index + 1}</p>
                        <div className="flex flex-col gap-4">
                            <h3 className="text-2xl sm:text-3xl md:text-5xl">{step.name}</h3>
                            <p>{step.description}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    );
}
