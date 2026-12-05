import type { Metadata } from "next";
import HomePage from "./_components/home-page";

const title = "Cosyment | Pixmori – Independent Developer & Open Source";
const description = "Explore Pixmori’s independent software projects: Android and Flutter apps, Kotlin and TypeScript development, AI products including Modelify, and open-source tools.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/",
    languages: { "en": "https://cosyment.com/", "zh-CN": "https://cosyment.com/zh" }
  },
  openGraph: { title, description, url: "/", locale: "en_US", alternateLocale: ["zh_CN"], type: "website" },
  twitter: { card: "summary_large_image", title, description, images: ["/social-card"] }
};

export default function Home() {
  return <HomePage initialLang="en" />;
}
