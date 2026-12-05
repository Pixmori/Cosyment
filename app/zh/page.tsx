import type { Metadata } from "next";
import HomePage from "../_components/home-page";

const title = "Cosyment | Pixmori – 独立开发者与开源项目";
const description = "了解 Pixmori 的独立软件项目：Android 与 Flutter 应用、Kotlin 与 TypeScript 开发、Modelify AI 产品及开源工具。";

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
  return <HomePage initialLang="zh" />;
}
