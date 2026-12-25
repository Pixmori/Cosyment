import type { Metadata } from "next";
import { BlogIndex } from "../../_components/blog-pages";
import { getPosts } from "../../_lib/blog";

export const metadata: Metadata = {
  title: "文章与观察",
  description: "独立观察 AI、科技、互联网、数字产品与未来趋势。",
  alternates: {
    types: { "application/rss+xml": "/zh/feed.xml" },
    canonical: "/zh/blog",
    languages: { en: "https://cosyment.com/blog", "zh-CN": "https://cosyment.com/zh/blog" }
  },
  openGraph: {
    title: "文章与观察",
    description: "独立观察 AI、科技、互联网、数字产品与未来趋势。",
    url: "/zh/blog",
    locale: "zh_CN",
    alternateLocale: ["en_US"],
    type: "website"
  },
  twitter: { card: "summary_large_image", title: "文章与观察", description: "独立观察 AI、科技、互联网、数字产品与未来趋势。", images: ["/social-card"] }
};

export default function ChineseBlogPage() {
  return <BlogIndex locale="zh" posts={getPosts("zh")} />;
}

