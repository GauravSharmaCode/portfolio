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
                <link href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,500;0,600;0,700;1,500&family=Roboto:wght@400;500;700&display=swap" rel="stylesheet" />
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css" integrity="sha512-z3gLpd7yknf1YoNbCzqRKc4qyor8gaKU1qmn+CShxbuBusANI9QpRohGBreCFkKxLhei6S9CQXFEbbKuqLg0DA==" crossOrigin="anonymous" referrerPolicy="no-referrer" />
            </head>
            <body className="relative bg-slate-950 text-white">
                <AppShell>{children}</AppShell>
                <div className="absolute left-0 top-0 z-[-1] min-h-screen w-full opacity-70">
                    <div id="particles-js" className="absolute inset-0" />
                </div>
            </body>
        </html>
    );
}
