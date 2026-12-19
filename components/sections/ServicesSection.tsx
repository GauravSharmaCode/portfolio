import { services } from "../../data/content";

export default function ServicesSection() {
    return (
        <section id="services" className="section-spacing">
            <div className="section-heading">
                <p>Ways to start</p>
                <h2>Choose the outcome, then request a quote.</h2>
            </div>
            <div className="grid gap-4 lg:grid-cols-3">
                {services.map((service) => (
                    <article key={service.id} className="panel flex flex-col gap-5">
                        <h3 className="text-2xl font-semibold">{service.name}</h3>
                        <p className="text-slate-300">
                            <span className="block text-sm uppercase tracking-[0.14em] text-slate-500">
                                Example request
                            </span>
                            “{service.request}”
                        </p>
                        <p className="leading-7 text-slate-300">{service.outcome}</p>
                        <a className="mt-auto font-medium text-violet-300 underline-offset-4 hover:underline" href={`#contact?service=${service.id}`}>
                            Request a quote for this
                        </a>
                    </article>
                ))}
            </div>
        </section>
    );
}
