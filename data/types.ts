export type ServiceId = "debugging" | "integrations" | "automation" | "other";

export interface Service {
    id: Exclude<ServiceId, "other">;
    name: string;
    request: string;
    outcome: string;
}

export interface Project {
    name: string;
    problem: string;
    decision: string;
    behavior: string;
    href: string;
    linkLabel: string;
}

export interface SkillGroup {
    name: string;
    skills: string[];
}
