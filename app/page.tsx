import { getPosts } from "./_lib/blog";
import { brandTitle, brandDescription } from "./_lib/editorial";
import type { Metadata } from "next";
import HomePage from "./_components/home-page";

const title = brandTitle.en;
const description = brandDescription.en;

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
  return <HomePage initialLang="en" posts={getPosts("en").map(({ content, ...summary }) => summary)} />;
}

