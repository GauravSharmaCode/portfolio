import AboutSection from "./sections/AboutSection";
import EnquirySection from "./sections/EnquirySection";
import IntroSection from "./sections/IntroSection";
import ProcessSection from "./sections/ProcessSection";
import ProjectsSection from "./sections/ProjectsSection";
import ServicesSection from "./sections/ServicesSection";
import TechIcons from "./common/TechIcons";

export default function Main() {
    return (
        <main className="flex flex-1 flex-col p-4">
            <IntroSection />
            <TechIcons />
            <ServicesSection />
            <ProjectsSection />
            <AboutSection />
            <ProcessSection />
            <EnquirySection />
        </main>
    );
}
