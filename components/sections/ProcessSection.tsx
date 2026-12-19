import { processSteps } from "../../data/content";

export default function ProcessSection() {
    return (
        <section id="process" className="section-spacing">
            <div className="section-heading">
                <p>How an engagement works</p>
                <h2>Scope, cost, and verification come before surprises.</h2>
            </div>
            <ol className="grid gap-4 lg:grid-cols-3">
                {processSteps.map((step, index) => (
                    <li key={step.name} className="panel">
                        <p className="text-sm font-semibold text-violet-300">0{index + 1}</p>
                        <h3 className="mt-3 text-2xl font-semibold">{step.name}</h3>
                        <p className="mt-3 leading-7 text-slate-300">{step.description}</p>
                    </li>
                ))}
            </ol>
        </section>
    );
}
