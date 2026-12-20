export function scrollBehavior(): ScrollBehavior {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return "auto";
    }
    return "smooth";
}

export function scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: scrollBehavior() });
}

export function followLink(link: string) {
    if (link.startsWith("#")) {
        const id = link.slice(1).split("?")[0];
        if (!id || !document.getElementById(id)) return;
        scrollToSection(id);
        const nextUrl = `${window.location.pathname}${window.location.search}#${id}`;
        if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== nextUrl) {
            window.history.pushState(null, "", nextUrl);
        }
        return;
    }

    if (/^https?:\/\//i.test(link)) {
        window.open(link, "_blank", "noopener,noreferrer");
    }
}

export function openEnquiry(serviceId: string) {
    const nextUrl = `${window.location.pathname}?service=${encodeURIComponent(serviceId)}#contact`;
    window.history.pushState(null, "", nextUrl);
    scrollToSection("contact");
    window.dispatchEvent(new Event("enquiry-navigate"));
}

export function readServiceParam(): string | null {
    const fromSearch = new URLSearchParams(window.location.search).get("service");
    if (fromSearch) return fromSearch;

    const hash = window.location.hash.startsWith("#") ? window.location.hash.slice(1) : window.location.hash;
    const query = hash.includes("?") ? hash.slice(hash.indexOf("?") + 1) : hash;
    return new URLSearchParams(query).get("service");
}
