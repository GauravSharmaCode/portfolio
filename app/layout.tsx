import type { Metadata } from "next";
import type { ReactNode } from "react";
import AppShell from "@/components/layout/AppShell";
import { site } from "@/data/content";
import "./globals.css";

export const metadata: Metadata = {
    metadataBase: new URL(site.url),
    title: "Gaurav Sharma | Backend bug fixes and automation",
    description: site.description,
    alternates: {
        canonical: "/",
    },
    openGraph: {
        title: "Gaurav Sharma | Backend bug fixes and automation",
        description: site.description,
        url: site.url,
        siteName: site.name,
        type: "website",
        images: [
            {
                url: "/images/profile.png",
                alt: "Portrait of Gaurav Sharma",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Gaurav Sharma | Backend bug fixes and automation",
        description: site.description,
        images: ["/images/profile.png"],
    },
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&family=Roboto:wght@400;500;700&display=swap" rel="stylesheet" />
            </head>
            <body className="bg-slate-950 text-slate-100 antialiased">
                <AppShell>{children}</AppShell>
            </body>
        </html>
    );
}
