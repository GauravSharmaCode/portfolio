"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { services, site } from "../../data/content";
import { ServiceId } from "../../data/types";
import { readServiceParam, scrollToSection } from "../common/navigation";

const MAILTO_LIMIT = 1800;

const options: Array<{ id: ServiceId; label: string }> = [
    ...services.map((service) => ({ id: service.id, label: service.name })),
    { id: "other", label: "Something else / not sure" },
];

function isServiceId(value: string | null): value is ServiceId {
    return options.some((option) => option.id === value);
}

function openMailDraft(url: string) {
    const link = document.createElement("a");
    link.href = url;
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();
}

export default function EnquirySection() {
    const [service, setService] = useState<ServiceId>("automation");
    const [description, setDescription] = useState("");
    const [stack, setStack] = useState("");
    const [timeline, setTimeline] = useState("");
    const [budget, setBudget] = useState("");
    const [briefVisible, setBriefVisible] = useState(false);
    const [notice, setNotice] = useState("");
    const briefRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        const applySelection = () => {
            const selected = readServiceParam();
            if (isServiceId(selected)) {
                setService(selected);
            }
            const section = window.location.hash.replace(/^#/, "").split("?")[0];
            if (section === "contact") {
                window.setTimeout(() => scrollToSection("contact"), 0);
            }
        };

        applySelection();
        window.addEventListener("hashchange", applySelection);
        window.addEventListener("popstate", applySelection);
        window.addEventListener("enquiry-navigate", applySelection);
        return () => {
            window.removeEventListener("hashchange", applySelection);
            window.removeEventListener("popstate", applySelection);
            window.removeEventListener("enquiry-navigate", applySelection);
        };
    }, []);

    const selectedLabel = options.find((option) => option.id === service)?.label ?? options[0].label;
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
        lines.push("", "Please let me know the scope, cost, and what you need from me before work starts.");
        return lines.join("\n");
    }, [budget, description, selectedLabel, stack, timeline]);

    const subject = `Project enquiry: ${selectedLabel}`;
    const fullBrief = `To: ${site.email}\nSubject: ${subject}\n\n${brief}`;
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;

    const writeService = (next: ServiceId) => {
        const url = `${window.location.pathname}?service=${next}#contact`;
        window.history.pushState(null, "", url);
    };

    const revealBrief = (message: string, focusBrief = false) => {
        setBriefVisible(true);
        setNotice(message);
        if (focusBrief) {
            window.setTimeout(() => briefRef.current?.focus(), 0);
        }
    };

    const onSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!description.trim()) {
            setBriefVisible(false);
            setNotice("Add a short description before opening the draft.");
            return;
        }

        if (mailto.length > MAILTO_LIMIT) {
            revealBrief("This brief is too long for an email link. Copy the brief below and paste it into your email.", true);
            return;
        }

        revealBrief("Your email app should open an editable draft. Review it, then send it yourself. The brief stays on this page.");
        window.setTimeout(() => openMailDraft(mailto), 0);
    };

    const copyBrief = async () => {
        if (!description.trim()) {
            setBriefVisible(false);
            setNotice("Add a short description before copying the brief.");
            return;
        }

        setBriefVisible(true);
        try {
            await navigator.clipboard.writeText(fullBrief);
            setNotice("Project brief copied. Paste it into your email if the draft did not open.");
        } catch {
            setNotice("Clipboard access was unavailable. The brief below is selected so you can copy it manually.");
            window.setTimeout(() => {
                briefRef.current?.focus();
                briefRef.current?.select();
            }, 0);
        }
    };

    return (
        <section id="contact" className="scroll-mt-28 py-20 lg:py-32">
            <div className="mb-12 flex flex-col gap-2 text-center">
                <p className="text-lg sm:text-xl md:text-2xl">Start a project</p>
                <h2 className="text-3xl font-semibold sm:text-4xl md:text-5xl">
                    Describe the workflow. I will reply with <span className="poppins text-violet-400">scope and cost.</span>
                </h2>
            </div>
            <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[minmax(0,1.4fr)_18rem]">
                <form className="grid gap-5 rounded-lg border border-solid border-violet-700 p-4 sm:p-6 md:p-8" onSubmit={onSubmit} noValidate>
                    <fieldset>
                        <legend className="text-lg font-semibold">What do you need help with?</legend>
                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                            {options.map((option) => (
                                <label key={option.id} className="flex items-start gap-3 rounded-md border border-violet-950 px-3 py-3 leading-6">
                                    <input
                                        className="mt-1 accent-violet-400"
                                        type="radio"
                                        name="service"
                                        value={option.id}
                                        checked={service === option.id}
                                        onChange={() => {
                                            setService(option.id);
                                            setNotice("");
                                            writeService(option.id);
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
                            placeholder={
                                service === "debugging"
                                    ? "What did you expect to happen, and what happened instead?"
                                    : service === "automation"
                                      ? "What should the workflow do, and which tools can it use?"
                                      : "What outcome do you want?"
                            }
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
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                        <button className="glow-button px-6 py-3 text-base" type="submit">Open email draft &rarr;</button>
                        <button className="rounded-full px-5 py-3 text-violet-400 duration-200 hover:text-violet-300" type="button" onClick={copyBrief}>Copy project brief</button>
                    </div>
                    {notice && <p role="status" className="leading-6 text-violet-300">{notice}</p>}
                    {briefVisible && (
                        <label className="grid gap-2 text-sm font-medium" htmlFor="project-brief">
                            Project brief
                            <textarea
                                id="project-brief"
                                ref={briefRef}
                                className="field font-mono"
                                readOnly
                                rows={12}
                                value={fullBrief}
                            />
                        </label>
                    )}
                </form>

                <aside className="h-fit rounded-lg border border-solid border-violet-700 p-6 text-center">
                    <p className="mx-auto bg-white px-4 py-2 font-medium text-slate-950">Prefer email directly?</p>
                    <p className="mt-4">The form only prepares a draft. It does not send anything.</p>
                    <a className="mt-4 block break-all text-violet-400" href={`mailto:${site.email}`}>
                        {site.email}
                    </a>
                </aside>
            </div>
        </section>
    );
}
