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
        <figure aria-label="Example of two deliveries producing one invoice">
            <figcaption className="mb-6 flex items-center justify-between gap-4 text-sm">
                <span className="poppins font-semibold text-violet-400">Example</span>
                <span className="text-slate-400">Fictional data</span>
            </figcaption>
            <ol className={`grid gap-8 ${compact ? "" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
                {steps.map((step, index) => (
                    <li key={step.label}>
                        <p className="poppins text-4xl font-semibold text-slate-500 sm:text-5xl">0{index + 1}</p>
                        <p className="mt-3 text-xl sm:text-2xl">{step.label}</p>
                        <p className="mt-2 text-slate-300">{step.detail}</p>
                    </li>
                ))}
            </ol>
            {!compact && (
                <p className="mt-6 text-slate-300">
                    The second delivery is the same event, not a second order.
                </p>
            )}
        </figure>
    );
}
