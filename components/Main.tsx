import AboutSection from "./sections/AboutSection";
import EnquirySection from "./sections/EnquirySection";
import IntroSection from "./sections/IntroSection";
import ProcessSection from "./sections/ProcessSection";
import ProjectsSection from "./sections/ProjectsSection";
import ServicesSection from "./sections/ServicesSection";

export default function Main() {
    return (
        <main className="flex flex-1 flex-col px-4 sm:px-6">
            <IntroSection />
            <ServicesSection />
            <ProjectsSection />
            <AboutSection />
            <ProcessSection />
            <EnquirySection />
        </main>
    );
}
