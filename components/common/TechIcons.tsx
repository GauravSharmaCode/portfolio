"use client";

import { useState } from "react";

interface TechItem {
    name: string;
    slug?: string;
    href?: string;
}

const techStack: TechItem[] = [
    { name: "JavaScript", slug: "javascript" },
    { name: "TypeScript", slug: "typescript" },
    { name: "C++", slug: "cplusplus" },
    { name: "Python", slug: "python" },
    { name: "MCP", slug: "modelcontextprotocol" },
    { name: "Django", slug: "django" },
    { name: "React", slug: "react" },
    { name: "Next.js", slug: "nextdotjs" },
    { name: "TailwindCSS", slug: "tailwindcss" },
    { name: "Node.js", slug: "nodedotjs" },
    { name: "Express", slug: "express" },
    { name: "MySQL", slug: "mysql" },
    { name: "MongoDB", slug: "mongodb" },
    { name: "AWS" },
    { name: "Docker", slug: "docker" },
    { name: "Git", slug: "git" },
    { name: "GitHub Actions", slug: "githubactions" },
    { name: "Obsidian", slug: "obsidian" },
    { name: "GitHub Copilot", slug: "githubcopilot" },
    { name: "Ollama", slug: "ollama" },
    { name: "LangChain", slug: "langchain" },
    { name: "Google Gen AI", slug: "google" },
];

function TechLogo({ name, slug, href }: TechItem) {
    const [failed, setFailed] = useState(false);
    const logoUrl = slug ? `https://cdn.simpleicons.org/${slug}/ffffff` : null;
    const showImage = Boolean(logoUrl) && !failed;

    return (
        <a
            href={href ?? "#"}
            className="flex h-10 w-10 items-center justify-center text-white duration-200 hover:opacity-80"
            title={name}
        >
            {showImage ? (
                <img
                    src={logoUrl ?? ""}
                    alt={name}
                    className="h-6 w-6 object-contain"
                    onError={() => setFailed(true)}
                    loading="lazy"
                />
            ) : (
                <span className="text-[10px] uppercase tracking-wide opacity-70">
                    {name}
                </span>
            )}
        </a>
    );
}

export default function TechIcons() {
    return (
        <div className="mt-4 flex flex-nowrap items-center gap-3 overflow-x-auto sm:justify-center sm:mt-0">
            {techStack.map((tech) => (
                <TechLogo key={tech.name} {...tech} />
            ))}
        </div>
    );
}
