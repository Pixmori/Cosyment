import type { Metadata } from "next";
import "./globals.css";

const title = "Cosyment | Pixmori – Independent Developer & Open Source";
const description = "Explore Pixmori’s independent software projects: Android and Flutter apps, Kotlin and TypeScript development, AI products including Modelify, and open-source tools.";
export const metadata: Metadata = {
  metadataBase: new URL("https://cosyment.com"),
  title: { default: title, template: "%s | Cosyment" },
  description,
  applicationName: "Cosyment",
  authors: [{ name: "Pixmori", url: "https://github.com/Pixmori" }],
  creator: "Pixmori",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { title, description, siteName: "Cosyment", type: "website", url: "/", locale: "en_US", images: [{ url: "/social-card", width: 1200, height: 630, alt: "Cosyment — Pixmori, independent developer and product builder" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/social-card"] },
  icons: { icon: "/icon.svg" }
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": "https://cosyment.com/#website", url: "https://cosyment.com/", name: "Cosyment", publisher: { "@id": "https://cosyment.com/#pixmori" } },
    { "@type": "ProfilePage", "@id": "https://cosyment.com/#profile", url: "https://cosyment.com/", name: title, description, isPartOf: { "@id": "https://cosyment.com/#website" }, mainEntity: { "@id": "https://cosyment.com/#pixmori" } },
    { "@type": "Person", "@id": "https://cosyment.com/#pixmori", name: "Pixmori", url: "https://cosyment.com/", jobTitle: "Independent Developer", description: "Independent developer building mobile applications, AI products and public software projects.", sameAs: ["https://github.com/Pixmori"], knowsAbout: ["Android", "Kotlin", "Flutter", "TypeScript", "Software development", "Artificial intelligence"] }
  ]
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />{children}</body></html>;
}
