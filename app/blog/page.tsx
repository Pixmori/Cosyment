import type { Metadata } from "next";
import { BlogIndex } from "../_components/blog-pages";
import { getPosts } from "../_lib/blog";

export const metadata: Metadata = {
  title: "Writing",
  description: "Practical notes on Android, Kotlin, Jetpack Compose, Flutter, product engineering, and independent software development by Pixmori.",
  alternates: {
    canonical: "/blog",
    languages: { en: "https://cosyment.com/blog", "zh-CN": "https://cosyment.com/zh/blog" }
  },
  openGraph: {
    title: "Writing | Cosyment",
    description: "Engineering notes on Android, Flutter, and independent product building.",
    url: "/blog",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
    type: "website"
  },
  twitter: { card: "summary_large_image", title: "Writing | Cosyment", description: "Engineering notes on Android, Flutter, and independent product building.", images: ["/social-card"] }
};

export default function BlogPage() {
  return <BlogIndex locale="en" posts={getPosts("en")} />;
}
