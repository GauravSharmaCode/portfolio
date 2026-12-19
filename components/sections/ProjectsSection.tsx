import EventDiagram from "../common/EventDiagram";
import { projects } from "../../data/content";

export default function ProjectsSection() {
    return (
        <section id="projects" className="section-spacing">
            <div className="section-heading">
                <p>Selected work</p>
                <h2>Evidence you can inspect.</h2>
            </div>

            <article id="example" className="panel scroll-mt-28">
                <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-violet-300">
                            Independent demonstration
                        </p>
                        <h3 className="mt-2 text-2xl font-semibold sm:text-3xl">
                            Why did one order create two invoices?
                        </h3>
                    </div>
                    <p className="max-w-xs text-sm leading-6 text-slate-400">
                        Fictional data. Not a client incident or a claim about an external billing provider.
                    </p>
                </div>
                <EventDiagram />
                <div className="mt-6 grid gap-5 md:grid-cols-2">
                    <div>
                        <h4 className="font-semibold text-white">What the evidence showed</h4>
                        <p className="mt-2 leading-7 text-slate-300">
                            Event <code>evt_1001</code> arrived twice after its first acknowledgement was delayed. The original handler created a new local invoice on every attempt.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold text-white">What changed</h4>
                        <p className="mt-2 leading-7 text-slate-300">
                            The invoice record now uses its source and event ID as a unique identity. A repeated delivery returns the existing record, while a different event still creates one.
                        </p>
                    </div>
                </div>
                <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-md bg-slate-950 p-3">
                        <dt className="text-xs uppercase tracking-wide text-slate-500">Deliveries</dt>
                        <dd className="mt-1 text-2xl font-semibold">3</dd>
                    </div>
                    <div className="rounded-md bg-slate-950 p-3">
                        <dt className="text-xs uppercase tracking-wide text-slate-500">Before</dt>
                        <dd className="mt-1 text-2xl font-semibold">3</dd>
                    </div>
                    <div className="rounded-md bg-slate-950 p-3">
                        <dt className="text-xs uppercase tracking-wide text-slate-500">After</dt>
                        <dd className="mt-1 text-2xl font-semibold">2</dd>
                    </div>
                </dl>
                <p className="mt-4 text-sm leading-6 text-slate-400">
                    Measured by replaying the fixture locally: 3 attempts, 2 distinct events, 3 invoices before the identity check, and 2 after it. The repository check is documented in <code>examples/duplicate-invoice</code>.
                </p>
            </article>

            <div className="mt-4 grid gap-4 lg:grid-cols-3">
                {projects.map((project) => (
                    <article key={project.name} className="panel flex flex-col gap-4">
                        <h3 className="text-2xl font-semibold">{project.name}</h3>
                        <p className="leading-7 text-slate-300"><strong className="text-white">Problem: </strong>{project.problem}</p>
                        <p className="leading-7 text-slate-300"><strong className="text-white">Decision: </strong>{project.decision}</p>
                        <p className="leading-7 text-slate-300"><strong className="text-white">Observable behavior: </strong>{project.behavior}</p>
                        <a className="mt-auto font-medium text-violet-300 underline-offset-4 hover:underline" href={project.href} target="_blank" rel="noopener noreferrer">
                            {project.linkLabel}
                        </a>
                    </article>
                ))}
            </div>
        </section>
    );
}
