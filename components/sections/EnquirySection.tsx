"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { services, site } from "../../data/content";
import { ServiceId } from "../../data/types";

const options: Array<{ id: ServiceId; label: string }> = [
    ...services.map((service) => ({ id: service.id, label: service.name })),
    { id: "other", label: "Something else / not sure" },
];

function isServiceId(value: string | null): value is ServiceId {
    return options.some((option) => option.id === value);
}

export default function EnquirySection() {
    const [service, setService] = useState<ServiceId>("debugging");
    const [description, setDescription] = useState("");
    const [stack, setStack] = useState("");
    const [timeline, setTimeline] = useState("");
    const [budget, setBudget] = useState("");
    const [draft, setDraft] = useState("");
    const [notice, setNotice] = useState("");

    useEffect(() => {
        const applySelection = () => {
            const params = new URLSearchParams(window.location.hash.split("?")[1] ?? "");
            const selected = params.get("service");
            if (isServiceId(selected)) {
                setService(selected);
            }
        };

        applySelection();
        window.addEventListener("hashchange", applySelection);
        return () => window.removeEventListener("hashchange", applySelection);
    }, []);

    const selectedLabel = options.find((option) => option.id === service)?.label ?? "Project enquiry";
    const brief = useMemo(() => {
        const lines = [
            "Hello Gaurav,",
            "",
            `I need help with: ${selectedLabel}.`,
            "",
            "Project brief:",
            description.trim(),
        ];

        if (stack.trim()) lines.push("", `Stack or tools: ${stack.trim()}`);
        if (timeline.trim()) lines.push(`Timeline: ${timeline.trim()}`);
        if (budget.trim()) lines.push(`Budget range: ${budget.trim()}`);
        lines.push(
            "",
            "Please let me know the scope, cost, and what you need from me before work starts.",
        );
        return lines.join("\n");
    }, [budget, description, selectedLabel, stack, timeline]);

    const subject = `Project enquiry: ${selectedLabel}`;
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;

    const onSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!description.trim()) {
            setDraft("");
            setNotice("Add a short description before opening the draft.");
            return;
        }

        setDraft(brief);
        setNotice("Your email app should open an editable draft. Review it, then send it yourself.");
        window.location.href = mailto;
    };

    const copyBrief = async () => {
        if (!description.trim()) {
            setDraft("");
            setNotice("Add a short description before copying the brief.");
            return;
        }

        const fullBrief = `To: ${site.email}\nSubject: ${subject}\n\n${brief}`;
        setDraft(brief);
        try {
            await navigator.clipboard.writeText(fullBrief);
            setNotice("Project brief copied. Paste it into your email if the draft did not open.");
        } catch {
            setNotice("Clipboard access was unavailable. Select the brief below and copy it manually.");
        }
    };

    return (
        <section id="contact" className="section-spacing scroll-mt-28">
            <div className="section-heading">
                <p>Start a project</p>
                <h2>Describe the problem. I will reply with scope and cost.</h2>
            </div>
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(18rem,0.6fr)]">
                <form className="panel grid gap-5" onSubmit={onSubmit} noValidate>
                    <fieldset>
                        <legend className="text-sm font-semibold text-white">What do you need help with?</legend>
                        <div className="mt-3 grid gap-2 sm:grid-cols-2">
                            {options.map((option) => (
                                <label key={option.id} className="flex items-start gap-3 rounded-md border border-slate-800 bg-slate-950 p-3 text-sm leading-6">
                                    <input
                                        className="mt-1"
                                        type="radio"
                                        name="service"
                                        value={option.id}
                                        checked={service === option.id}
                                        onChange={() => {
                                            setService(option.id);
                                            setNotice("");
                                        }}
                                    />
                                    {option.label}
                                </label>
                            ))}
                        </div>
                    </fieldset>

                    <label className="grid gap-2 text-sm font-medium" htmlFor="description">
                        Short description
                        <textarea
                            id="description"
                            className="field"
                            required
                            minLength={10}
                            maxLength={2000}
                            rows={5}
                            value={description}
                            onChange={(event) => setDescription(event.target.value)}
                            placeholder={service === "debugging" ? "What did you expect to happen, and what happened instead?" : "What outcome do you want?"}
                        />
                    </label>
                    <div className="grid gap-4 sm:grid-cols-3">
                        <label className="grid gap-2 text-sm font-medium" htmlFor="stack">
                            Stack <span className="font-normal text-slate-500">(optional)</span>
                            <input id="stack" className="field" maxLength={200} value={stack} onChange={(event) => setStack(event.target.value)} />
                        </label>
                        <label className="grid gap-2 text-sm font-medium" htmlFor="timeline">
                            Timeline <span className="font-normal text-slate-500">(optional)</span>
                            <input id="timeline" className="field" maxLength={120} value={timeline} onChange={(event) => setTimeline(event.target.value)} />
                        </label>
                        <label className="grid gap-2 text-sm font-medium" htmlFor="budget">
                            Budget <span className="font-normal text-slate-500">(optional)</span>
                            <input id="budget" className="field" maxLength={120} value={budget} onChange={(event) => setBudget(event.target.value)} />
                        </label>
                    </div>
                    <p className="text-sm leading-6 text-slate-400">
                        Do not include passwords, API keys, customer data, or production logs. This stays in your browser until you open or copy the draft.
                    </p>
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <button className="primary-action" type="submit">Open email draft</button>
                        <button className="secondary-action" type="button" onClick={copyBrief}>Copy project brief</button>
                    </div>
                    {notice && <p role="status" className="text-sm leading-6 text-violet-200">{notice}</p>}
                    {draft && (
                        <pre className="overflow-x-auto whitespace-pre-wrap rounded-md bg-slate-950 p-4 text-sm leading-6 text-slate-300">
                            {`To: ${site.email}\nSubject: ${subject}\n\n${draft}`}
                        </pre>
                    )}
                </form>

                <aside className="panel h-fit">
                    <h3 className="text-xl font-semibold">Prefer email directly?</h3>
                    <p className="mt-3 leading-7 text-slate-300">Use the same address. The form only prepares a draft; it does not send anything.</p>
                    <a className="mt-5 block break-all font-medium text-violet-300 underline-offset-4 hover:underline" href={`mailto:${site.email}`}>
                        {site.email}
                    </a>
                    <div className="mt-6 space-y-3">
                        <a className="block text-slate-300 underline-offset-4 hover:text-white hover:underline" href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                        <a className="block text-slate-300 underline-offset-4 hover:text-white hover:underline" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                    </div>
                </aside>
            </div>
        </section>
    );
}
