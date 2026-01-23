import AboutSection from "./sections/AboutSection";
import IntroSection from "./sections/IntroSection";
import ProjectsSection from "./sections/ProjectsSection";
import TechIcons from "./common/TechIcons";
import { benefits, steps } from "../data/content";

export default function Main() {
    return (
        <main className="flex flex-col flex-1 p-4">
            <IntroSection />
            <TechIcons />
            <ProjectsSection steps={steps} />
            <AboutSection benefits={benefits} />
        </main>
    );
}
