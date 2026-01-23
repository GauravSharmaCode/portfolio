import Step from "../common/Step";
import { StepData } from "../../data/types";

interface ProjectsSectionProps {
    steps: StepData[];
}

export default function ProjectsSection({ steps }: ProjectsSectionProps) {
    return (
        <section className="py-20 lg:py-32 flex flex-col gap-24" id="projects">
            <div className="flex flex-col gap-2 text-center">
                <h6 className="text-large sm:text-xl md:text-2xl">
                    Curious to see my work?
                </h6>
                <h3 className="font-semibold text-3xl sm:text-4xl md:text-5xl">
                    A few of my <span className="poppins text-violet-400">creative</span> endeavors.
                </h3>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-10">
                <Step step={steps[0]}>
                    <p>
                        A backend-focused service designed to enable efficient document search through
                        well-defined <strong className="text-violet-400">REST APIs</strong> and
                        structured querying. The project emphasizes
                        <strong className="text-violet-400"> data modeling</strong>,
                        predictable system behavior, and maintainable backend architecture.
                    </p>
                </Step>

                <Step step={steps[1]}>
                    <p>
                        An AI-assisted backend system that generates personalized study plans using
                        <strong className="text-violet-400"> constrained GenAI logic</strong>.
                        Built with clear separation between decision-making,
                        data persistence, and API layers to ensure reliability and transparency.
                    </p>
                </Step>

                <Step step={steps[2]}>
                    <p>
                        A real-time messaging system built using
                        <strong className="text-violet-400"> WebSockets</strong> to support private and
                        group communication. Focuses on authentication,
                        message persistence, and handling concurrent users with
                        <strong className="text-violet-400"> low-latency, predictable behavior</strong>.
                    </p>
                </Step>
            </div>
        </section>
    );
}
