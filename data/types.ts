export type CatalogServiceId = "automation" | "integrations" | "debugging";

export type ServiceId = CatalogServiceId | "other";

export interface Service {
    id: CatalogServiceId;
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
