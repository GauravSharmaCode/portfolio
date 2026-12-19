import { site } from "../../data/content";

export default function Footer() {
    return (
        <footer className="mt-8 border-t border-slate-800 px-4 py-8 text-sm text-slate-400 sm:px-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p>© {new Date().getFullYear()} {site.name}. Quotes are agreed before paid work.</p>
                <div className="flex flex-wrap gap-4">
                    <a className="nav-link" href={`mailto:${site.email}`}>Email</a>
                    <a className="nav-link" href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                    <a className="nav-link" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </div>
            </div>
        </footer>
    );
}
