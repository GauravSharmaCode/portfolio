import { Benefit, StepData } from "./types";

export const steps: StepData[] = [
    {
        name: "Document Search Service",
        icon: "fa-solid fa-database",
        description:
            "A backend-focused document search service built with TypeScript, designed around clean APIs, efficient querying, and predictable system behavior. Emphasizes structured data access, indexing strategies, and backend reliability.",
        href: "https://github.com/GauravSharmaCode/document-search-service",
    },
    {
        name: "AI Study Planner",
        icon: "fa-solid fa-brain",
        description:
            "An AI-assisted backend system that generates personalized study plans using constrained GenAI logic. Designed with clear boundaries between decision-making, data storage, and API layers to avoid opaque or unreliable automation.",
        href: "https://github.com/GauravSharmaCode/AI-Study-Planner",
    },
    {
        name: "Live Chat Application",
        icon: "fa-solid fa-comments",
        description:
            "A real-time messaging system built using WebSockets, supporting private and group communication. Focused on authentication, message persistence, and handling concurrent users with predictable, low-latency behavior.",
        href: "https://github.com/GauravSharmaCode/LiveChatApp-main",
    },
];

export const benefits: Benefit[] = [
    {
        name: "a self-taught engineer",
        description:
            "I learned software development through hands-on experimentation, production exposure, and continuous self-study. What started with HTML, CSS, and JavaScript evolved into backend systems, APIs, databases, and distributed workflows.",
    },
    {
        name: "a problem solver focused on systems",
        description:
            "I enjoy working on problems that involve system behavior, failure modes, and edge cases. My interests lean toward backend engineering, asynchronous workflows, and understanding how software behaves under real-world load.",
    },
    {
        name: "a clear and dependable communicator",
        description:
            "I value direct, transparent communication and believe strong engineering outcomes depend on shared understanding. This approach helps teams move faster and avoid repeated mistakes.",
    },
];
