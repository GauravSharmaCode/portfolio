interface EventDiagramProps {
    compact?: boolean;
}

const steps = [
    { label: "Attempt 1", detail: "evt_1001 arrives" },
    { label: "Delayed ack", detail: "Sender retries" },
    { label: "Attempt 2", detail: "Same evt_1001" },
    { label: "One invoice", detail: "Duplicate ignored" },
];

export default function EventDiagram({ compact = false }: EventDiagramProps) {
    return (
        <figure
            className="rounded-lg border border-slate-800 bg-slate-900/80 p-5 text-left"
            aria-label="Example of two deliveries producing one invoice"
        >
            <figcaption className="mb-5 flex items-center justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-violet-300">
                    Example
                </span>
                <span className="text-xs text-slate-400">Fictional data</span>
            </figcaption>
            <ol className={`grid gap-3 ${compact ? "" : "sm:grid-cols-4"}`}>
                {steps.map((step, index) => (
                    <li key={step.label} className="rounded-md border border-slate-800 bg-slate-950 p-3">
                        <p className="text-xs text-slate-500">0{index + 1}</p>
                        <p className="mt-1 font-medium text-white">{step.label}</p>
                        <p className="mt-1 text-sm text-slate-400">{step.detail}</p>
                    </li>
                ))}
            </ol>
            {!compact && (
                <p className="mt-4 text-sm leading-6 text-slate-400">
                    The second box is another delivery of the same event, not a second order.
                </p>
            )}
        </figure>
    );
}
