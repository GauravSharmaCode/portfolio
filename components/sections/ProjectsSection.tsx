import EventDiagram from "../common/EventDiagram";
import { projects } from "../../data/content";

const icons = ["fa-solid fa-database", "fa-solid fa-brain", "fa-solid fa-book"];

export default function ProjectsSection() {
    return (
        <section id="projects" className="flex flex-col gap-16 py-20 lg:gap-24 lg:py-32">
            <div className="flex flex-col gap-2 text-center">
                <p className="text-lg sm:text-xl md:text-2xl">Selected work</p>
                <h2 className="text-3xl font-semibold sm:text-4xl md:text-5xl">
                    Evidence you can <span className="poppins text-violet-400">inspect.</span>
                </h2>
            </div>

            <article id="example" className="scroll-mt-28 rounded-lg border border-solid border-violet-700 p-4 sm:p-6 md:p-8">
                <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <p className="poppins font-semibold text-violet-400">Independent demonstration</p>
                        <h3 className="mt-2 text-2xl font-semibold sm:text-3xl md:text-4xl">
                            Why did one order create two invoices?
                        </h3>
                    </div>
                    <p className="max-w-xs text-slate-400">
                        Fictional data. Not a client incident or a claim about an external billing provider.
                    </p>
                </div>
                <EventDiagram />
                <div className="mt-8 grid gap-8 md:grid-cols-2">
                    <div>
                        <h4 className="text-xl font-semibold sm:text-2xl">What the evidence showed</h4>
                        <p className="mt-3">
                            Event <span className="text-violet-400">evt_1001</span> arrived twice after its first acknowledgement was delayed. The original handler created a new local invoice on every attempt.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-xl font-semibold sm:text-2xl">What changed</h4>
                        <p className="mt-3">
                            The invoice record now uses its source and event ID as a unique identity. A repeated delivery returns the existing record, while a different event still creates one.
                        </p>
                    </div>
                </div>
                <dl className="mt-8 grid grid-cols-3 gap-4 text-center">
                    <div>
                        <dt className="text-slate-400">Deliveries</dt>
                        <dd className="poppins text-4xl font-semibold text-violet-400 sm:text-5xl">3</dd>
                    </div>
                    <div>
                        <dt className="text-slate-400">Before</dt>
                        <dd className="poppins text-4xl font-semibold sm:text-5xl">3</dd>
                    </div>
                    <div>
                        <dt className="text-slate-400">After</dt>
                        <dd className="poppins text-4xl font-semibold text-violet-400 sm:text-5xl">2</dd>
                    </div>
                </dl>
                <p className="mt-6 text-slate-400">
                    Measured by replaying the fixture locally: 3 attempts, 2 distinct events, 3 invoices before the identity check, and 2 after it. The repository check is documented in examples/duplicate-invoice.
                </p>
            </article>

            <div className="grid grid-cols-1 gap-16 pt-6 lg:grid-cols-3 lg:gap-10">
                {projects.map((project, index) => (
                    <a
                        key={project.name}
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex cursor-pointer flex-col gap-4 rounded-lg border border-solid border-violet-700 p-4 text-center duration-200 hover:border-violet-400 sm:p-6 md:p-8"
                    >
                        <div className="mx-auto -mt-12 grid place-items-center bg-slate-950 px-4 text-5xl duration-200 sm:-mt-14 md:text-6xl">
                            <i className={icons[index]} />
                        </div>
                        <h3 className="text-xl font-medium sm:text-2xl md:text-3xl">{project.name}</h3>
                        <p>
                            <strong className="text-violet-400">Problem: </strong>
                            {project.problem}
                        </p>
                        <p>
                            <strong className="text-violet-400">Decision: </strong>
                            {project.decision}
                        </p>
                        <p>
                            <strong className="text-violet-400">Observable behavior: </strong>
                            {project.behavior}
                        </p>
                        <div className="mt-auto flex items-end">
                            <p className="ml-auto">{project.linkLabel} &rarr;</p>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
}
