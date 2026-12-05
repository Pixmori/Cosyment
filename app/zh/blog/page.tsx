import type { Metadata } from "next";
import { BlogIndex } from "../../_components/blog-pages";
import { getPosts } from "../../_lib/blog";

export const metadata: Metadata = {
  title: "技术博客",
  description: "Pixmori 关于 Android、Kotlin、Jetpack Compose、Flutter、产品工程与独立开发的实践笔记。",
  alternates: {
    canonical: "/zh/blog",
    languages: { en: "https://cosyment.com/blog", "zh-CN": "https://cosyment.com/zh/blog" }
  },
  openGraph: {
    title: "技术博客 | Cosyment",
    description: "关于 Android、Flutter 与独立产品构建的工程实践笔记。",
    url: "/zh/blog",
    locale: "zh_CN",
    alternateLocale: ["en_US"],
    type: "website"
  },
  twitter: { card: "summary_large_image", title: "技术博客 | Cosyment", description: "关于 Android、Flutter 与独立产品构建的工程实践笔记。", images: ["/social-card"] }
};

export default function ChineseBlogPage() {
  return <BlogIndex locale="zh" posts={getPosts("zh")} />;
}
