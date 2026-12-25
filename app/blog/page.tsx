import type { Metadata } from "next";
import { BlogIndex } from "../_components/blog-pages";
import { getPosts } from "../_lib/blog";

export const metadata: Metadata = {
  title: "Articles & Insights",
  description: "Independent perspectives on AI, technology, internet culture, digital products and future trends.",
  alternates: {
    types: { "application/rss+xml": "/feed.xml" },
    canonical: "/blog",
    languages: { en: "https://cosyment.com/blog", "zh-CN": "https://cosyment.com/zh/blog" }
  },
  openGraph: {
    title: "Articles & Insights",
    description: "Independent perspectives on AI, technology, internet culture, digital products and future trends.",
    url: "/blog",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
    type: "website"
  },
  twitter: { card: "summary_large_image", title: "Articles & Insights", description: "Independent perspectives on AI, technology, internet culture, digital products and future trends.", images: ["/social-card"] }
};

export default function BlogPage() {
  return <BlogIndex locale="en" posts={getPosts("en")} />;
}

