import { skillGroups } from "../../data/content";

export default function AboutSection() {
    return (
        <section id="about" className="section-spacing">
            <div className="grid items-center gap-8 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-12">
                <img
                    src="/images/profile.png"
                    alt="Portrait of Gaurav Sharma"
                    className="mx-auto h-72 w-72 rounded-lg object-cover object-top lg:h-80 lg:w-full"
                />
                <div>
                    <div className="section-heading lg:mx-0 lg:text-left">
                        <p>About</p>
                        <h2>A senior engineer for unfamiliar systems.</h2>
                    </div>
                    <div className="mt-6 space-y-4 text-base leading-7 text-slate-300">
                        <p>
                            I am a Senior Software Engineer at R Systems International. My work centers on production debugging, distributed workflows, asynchronous failure handling, and automation.
                        </p>
                        <p>
                            For a freelance engagement, that means I can investigate an existing backend, build the agreed API or integration, and document how to verify the result. Employment work and these public examples are separate.
                        </p>
                    </div>
                </div>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {skillGroups.map((group) => (
                    <section key={group.name} className="panel">
                        <h3 className="text-lg font-semibold">{group.name}</h3>
                        <ul className="mt-4 space-y-2 text-slate-300">
                            {group.skills.map((skill) => (
                                <li key={skill}>{skill}</li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
        </section>
    );
}
