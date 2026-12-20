import { Project, Service, SkillGroup } from "./types";

export const site = {
    name: "Gaurav Sharma",
    title: "Senior Software Engineer",
    url: "https://gauravsharmacode.vercel.app",
    email: "shrma.gurv@gmail.com",
    github: "https://github.com/GauravSharmaCode",
    linkedin: "https://www.linkedin.com/in/gauravsharmacode/",
    description:
        "Gaurav Sharma builds practical AI workflows and connects them to existing systems. Backend diagnosis is available as a separate engagement. Request a scoped quote.",
};

export const services: Service[] = [
    {
        id: "automation",
        name: "AI workflows & automation",
        request: "Our team looks up the same record in three tools, and a chat window cannot safely do it.",
        outcome:
            "One defined workflow, or a scoped AI connection to an approved data source, with access limits, error handling, and a handover guide. Model Context Protocol (MCP) is one implementation option.",
    },
    {
        id: "integrations",
        name: "API development & integrations",
        request: "Our checkout and invoicing tools get out of sync.",
        outcome:
            "An agreed endpoint or integration, handling for expected failure cases, tests, and setup instructions.",
    },
    {
        id: "debugging",
        name: "Backend diagnosis & bug fixes",
        request: "Some orders appear twice and we cannot reproduce it.",
        outcome:
            "A scoped investigation of one issue, findings with evidence, and a recommended next step. If the cause is uncertain, you get what was ruled out and what to capture next. Implementation is quoted separately unless already included.",
    },
];

export const projects: Project[] = [
    {
        name: "pi-memory",
        problem: "An AI agent needs durable local context without sending its memory store to a hosted service.",
        decision:
            "Store the work journal in local files and SQLite, then expose the same tools through a command-line interface and a local MCP server.",
        behavior:
            "The public project supports search, structured work entries, and keyword search when local embeddings are unavailable.",
        href: "https://github.com/GauravSharmaCode/pi-memory",
        linkLabel: "Inspect pi-memory",
    },
    {
        name: "AI Study Planner",
        problem: "A generated study plan needs to remain usable after a planned session is skipped.",
        decision:
            "Separate user authentication from schedule generation, and put skipped-session rescheduling in a background worker.",
        behavior:
            "The public services expose plan and session routes, use separate PostgreSQL databases, and include Docker Compose setup instructions.",
        href: "https://github.com/GauravSharmaCode/AI-Study-Planner",
        linkLabel: "Inspect AI Study Planner",
    },
    {
        name: "Document Search Service",
        problem: "A document API needs search without exposing one tenant's records to another.",
        decision:
            "Keep document metadata in PostgreSQL, search text in Elasticsearch, and require a tenant identifier at the API boundary.",
        behavior:
            "The public prototype includes tenant-scoped document and search routes, Redis caching and rate limiting, health checks, and Docker setup instructions.",
        href: "https://github.com/GauravSharmaCode/document-search-service",
        linkLabel: "Inspect Document Search Service",
    },
];

export const skillGroups: SkillGroup[] = [
    {
        name: "Automation",
        skills: ["MCP servers", "AI workflows", "Local agents"],
    },
    {
        name: "Backend",
        skills: ["TypeScript", "Node.js", "Express", "REST APIs"],
    },
    {
        name: "Data",
        skills: ["MySQL", "PostgreSQL", "MongoDB", "Redis"],
    },
    {
        name: "Cloud",
        skills: ["AWS Lambda", "SQS", "EventBridge", "Docker"],
    },
];

export const processSteps = [
    {
        name: "Scope",
        description:
            "Send the outcome you want, including which tools an AI workflow may use. I confirm what I need, what you will receive, and the cost before paid work starts.",
    },
    {
        name: "Build or investigate",
        description:
            "I build the agreed workflow or integration, or investigate one backend issue, and share material progress rather than disappearing until handover.",
    },
    {
        name: "Verify and hand over",
        description:
            "You receive the workflow or findings, the steps used to verify it, setup notes where relevant, and any remaining risks.",
    },
];
