"use client";

import { services } from "../../data/content";
import { openEnquiry } from "../common/navigation";

const icons: Record<string, string> = {
    automation: "fa-solid fa-robot",
    integrations: "fa-solid fa-plug",
    debugging: "fa-solid fa-magnifying-glass",
};

export default function ServicesSection() {
    return (
        <section id="services" className="flex flex-col gap-16 py-20 lg:gap-24 lg:py-32">
            <div className="flex flex-col gap-2 text-center">
                <p className="text-lg sm:text-xl md:text-2xl">Ways to start</p>
                <h2 className="text-3xl font-semibold sm:text-4xl md:text-5xl">
                    Start with the <span className="poppins text-violet-400">AI workflow.</span> Bug fixes are available too.
                </h2>
            </div>
            <div className="grid grid-cols-1 gap-16 pt-6 lg:grid-cols-3 lg:gap-10">
                {services.map((service) => (
                    <a
                        key={service.id}
                        href={`?service=${service.id}#contact`}
                        onClick={(event) => {
                            event.preventDefault();
                            openEnquiry(service.id);
                        }}
                        className="group flex cursor-pointer flex-col gap-4 rounded-lg border border-solid border-violet-700 p-4 text-center duration-200 hover:border-violet-400 sm:p-6 md:p-8"
                    >
                        <div className="mx-auto -mt-12 grid place-items-center bg-slate-950 px-4 text-5xl duration-200 sm:-mt-14 md:text-6xl">
                            <i className={icons[service.id]} />
                        </div>
                        <h3 className="text-xl font-medium sm:text-2xl md:text-3xl">{service.name}</h3>
                        <p>
                            <span className="text-violet-400">“{service.request}”</span>
                        </p>
                        <p>{service.outcome}</p>
                        <div className="mt-auto flex items-end">
                            <p className="ml-auto">Request a quote &rarr;</p>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
}
