interface DiagramStep {
    label: string;
    detail: string;
}

interface EventDiagramProps {
    label: string;
    note?: string;
    caption?: string;
    steps: DiagramStep[];
}

export default function EventDiagram({ label, note, caption, steps }: EventDiagramProps) {
    return (
        <figure aria-label={label}>
            <figcaption className="mb-6 flex items-center justify-between gap-4 text-sm">
                <span className="poppins font-semibold text-violet-400">{label}</span>
                {note && <span className="text-slate-400">{note}</span>}
            </figcaption>
            <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {(steps ?? []).map((step, index) => (
                    <li key={step.label}>
                        <p className="poppins text-4xl font-semibold text-slate-500 sm:text-5xl">0{index + 1}</p>
                        <p className="mt-3 text-xl sm:text-2xl">{step.label}</p>
                        <p className="mt-2 text-slate-300">{step.detail}</p>
                    </li>
                ))}
            </ol>
            {caption && <p className="mt-6 text-slate-300">{caption}</p>}
        </figure>
    );
}
