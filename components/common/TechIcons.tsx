"use client";

import { useState } from "react";

interface TechItem {
    name: string;
    slug?: string;
}

const techStack: TechItem[] = [
    { name: "JavaScript", slug: "javascript" },
    { name: "TypeScript", slug: "typescript" },
    { name: "Node.js", slug: "nodedotjs" },
    { name: "Express", slug: "express" },
    { name: "Next.js", slug: "nextdotjs" },
    { name: "React", slug: "react" },
    { name: "PostgreSQL", slug: "postgresql" },
    { name: "MySQL", slug: "mysql" },
    { name: "MongoDB", slug: "mongodb" },
    { name: "Redis", slug: "redis" },
    { name: "Docker", slug: "docker" },
    { name: "AWS" },
    { name: "MCP" },
];

function TechLogo({ name, slug }: TechItem) {
    const [failed, setFailed] = useState(false);
    const logoUrl = slug ? `https://cdn.simpleicons.org/${slug}/ffffff` : null;

    return (
        <span className="flex h-10 w-10 items-center justify-center text-white" title={name}>
            {logoUrl && !failed ? (
                <img src={logoUrl} alt={name} className="h-6 w-6 object-contain" onError={() => setFailed(true)} loading="lazy" />
            ) : (
                <span className="text-[10px] uppercase tracking-wide opacity-70">{name}</span>
            )}
        </span>
    );
}

export default function TechIcons() {
    return (
        <div className="mt-4 flex items-center gap-3 overflow-x-auto sm:mt-0 sm:justify-center" aria-label="Tools">
            {techStack.map((tech) => (
                <TechLogo key={tech.name} {...tech} />
            ))}
        </div>
    );
}
