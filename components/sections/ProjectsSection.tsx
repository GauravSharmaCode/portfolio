import EventDiagram from "../common/EventDiagram";
import { projects } from "../../data/content";

const featured = projects[0];
const supporting = projects.slice(1);
const icons = ["fa-solid fa-book", "fa-solid fa-database"];

export default function ProjectsSection() {
    return (
        <section id="projects" className="flex flex-col gap-16 py-20 lg:gap-24 lg:py-32">
            <div className="flex flex-col gap-2 text-center">
                <p className="text-lg sm:text-xl md:text-2xl">Selected work</p>
                <h2 className="text-3xl font-semibold sm:text-4xl md:text-5xl">
                    AI work you can <span className="poppins text-violet-400">inspect.</span>
                </h2>
            </div>

            <article id="example" className="scroll-mt-28 rounded-lg border border-solid border-violet-700 p-4 sm:p-6 md:p-8">
                <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <p className="poppins font-semibold text-violet-400">Public project</p>
                        <h3 className="mt-2 text-2xl font-semibold sm:text-3xl md:text-4xl">{featured.name}</h3>
                    </div>
                    <p className="max-w-xs text-slate-400">Not a client system. The repository is public and can be inspected directly.</p>
                </div>
                <EventDiagram
                    label="How the memory boundary works"
                    note="Local only"
                    caption="The agent can search its own journal. The memory store is not sent to a hosted service."
                    steps={[
                        { label: "Local journal", detail: "Files and SQLite" },
                        { label: "Same tools", detail: "CLI and MCP server" },
                        { label: "No hosted store", detail: "Memory stays local" },
                        { label: "Search fallback", detail: "Keywords if embeddings are down" },
                    ]}
                />
                <div className="mt-8 grid gap-8 md:grid-cols-2">
                    <div>
                        <h4 className="text-xl font-semibold sm:text-2xl">Problem</h4>
                        <p className="mt-3">{featured.problem}</p>
                    </div>
                    <div>
                        <h4 className="text-xl font-semibold sm:text-2xl">Decision</h4>
                        <p className="mt-3">{featured.decision}</p>
                    </div>
                </div>
                <p className="mt-6">{featured.behavior}</p>
                <a className="mt-6 inline-block text-violet-400 duration-200 hover:text-violet-300" href={featured.href} target="_blank" rel="noopener noreferrer">
                    {featured.linkLabel} &rarr;
                </a>
            </article>

            <div className="grid grid-cols-1 gap-16 pt-6 lg:grid-cols-2 lg:gap-10">
                {supporting.map((project, index) => (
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

            <article id="debugging-example" className="scroll-mt-28 rounded-lg border border-solid border-violet-950 p-4 sm:p-6 md:p-8">
                <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <p className="text-slate-400">Secondary example</p>
                        <h3 className="mt-2 text-2xl font-semibold sm:text-3xl">Why did one order create two invoices?</h3>
                    </div>
                    <p className="max-w-xs text-slate-400">Fictional data. Not a client incident or a claim about an external billing provider.</p>
                </div>
                <EventDiagram
                    label="Debugging example"
                    note="Fictional data"
                    caption="The second delivery is the same event, not a second order."
                    steps={[
                        { label: "Attempt 1", detail: "evt_1001 arrives" },
                        { label: "Delayed ack", detail: "Sender retries" },
                        { label: "Attempt 2", detail: "Same evt_1001" },
                        { label: "One invoice", detail: "Duplicate ignored" },
                    ]}
                />
                <div className="mt-8 grid gap-8 md:grid-cols-2">
                    <div>
                        <h4 className="text-xl font-semibold">What the evidence showed</h4>
                        <p className="mt-3">
                            Event <span className="text-violet-400">evt_1001</span> arrived twice after its first acknowledgement was delayed. The original handler created a new local invoice on every attempt.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-xl font-semibold">What changed</h4>
                        <p className="mt-3">
                            The invoice record now uses its event ID as its identity. A repeated delivery with the same order and amount returns the existing record. A repeated event ID with a different order or amount is reported as a conflict and does not create another invoice.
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
                    Measured by replaying the fixture locally: 3 attempts, 2 distinct events, 3 invoices before the identity check, and 2 after it. A conflicting replay of evt_1001 does not add a third invoice. Run it with <code>npm run check:example</code>.
                </p>
            </article>
        </section>
    );
}
