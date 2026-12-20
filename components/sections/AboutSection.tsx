import { skillGroups } from "../../data/content";

export default function AboutSection() {
    return (
        <section id="about" className="relative flex flex-col gap-16 py-20 sm:gap-20 lg:py-32">
            <div className="relative flex flex-col gap-2 py-4 text-center before:absolute before:left-0 before:top-0 before:h-1.5 before:w-2/3 before:bg-violet-700 after:absolute after:bottom-0 after:right-0 after:h-1.5 after:w-2/3 after:bg-violet-700">
                <p className="text-lg sm:text-xl md:text-2xl">Want to know more?</p>
                <h2 className="text-3xl font-semibold sm:text-4xl md:text-5xl">
                    A bit <span className="poppins text-violet-400">about</span> me.
                </h2>
            </div>
            <div className="mx-auto flex w-full max-w-[800px] flex-col gap-12">
                <p className="text-base sm:text-lg md:text-xl">
                    I am a Senior Software Engineer at R Systems International. My work centers on production debugging, distributed workflows, asynchronous failure handling, and automation.
                </p>
                <p className="text-base sm:text-lg md:text-xl">
                    For a freelance engagement, that means I can investigate an existing backend, build the agreed API or integration, and document how to verify the result. Employment work and these public examples are separate.
                </p>
            </div>
            <div className="mx-auto grid w-full max-w-[1000px] gap-10 sm:grid-cols-2 lg:grid-cols-4">
                {skillGroups.map((group) => (
                    <section key={group.name}>
                        <h3 className="poppins text-xl font-semibold text-violet-400">{group.name}</h3>
                        <ul className="mt-4 space-y-2">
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
