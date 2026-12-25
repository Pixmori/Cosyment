import { getPosts } from "../_lib/blog";
import { brandTitle, brandDescription } from "../_lib/editorial";
import type { Metadata } from "next";
import HomePage from "../_components/home-page";

const title = brandTitle.zh;
const description = brandDescription.zh;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/zh",
    languages: { "en": "https://cosyment.com/", "zh-CN": "https://cosyment.com/zh" }
  },
  openGraph: { title, description, url: "/zh", locale: "zh_CN", alternateLocale: ["en_US"], type: "website" },
  twitter: { card: "summary_large_image", title, description, images: ["/social-card"] }
};

export default function ChineseHome() {
  return <HomePage initialLang="zh" posts={getPosts("zh").map(({ content, ...summary }) => summary)} />;
}

