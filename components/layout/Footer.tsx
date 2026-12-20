import { site } from "../../data/content";

export default function Footer() {
    return (
        <footer className="flex flex-col items-center justify-center gap-4 border-t border-solid border-violet-950 bg-black py-20 sm:gap-8 sm:py-32">
            <p className="bg-white px-4 py-2 font-medium text-slate-950">Connect with me &darr;</p>
            <div className="flex flex-col items-center justify-center gap-4 px-4 text-center">
                <p>
                    <b className="pr-2">Email</b>
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                </p>
                <p>
                    <b className="pr-2">GitHub</b>
                    <a href={site.github} target="_blank" rel="noopener noreferrer" className="text-violet-400">
                        GauravSharmaCode
                        <sup className="pl-0.5 text-xs">
                            <i className="fa-solid fa-arrow-up-right-from-square" />
                        </sup>
                    </a>
                </p>
                <p>
                    <b className="pr-2">LinkedIn</b>
                    <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-violet-400">
                        gaurav_sharma-code
                        <sup className="pl-0.5 text-xs">
                            <i className="fa-solid fa-arrow-up-right-from-square" />
                        </sup>
                    </a>
                </p>
            </div>
            <p className="px-4 text-center text-slate-500">© {new Date().getFullYear()} {site.name}. Quotes are agreed before paid work.</p>
        </footer>
    );
}
