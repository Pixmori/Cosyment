import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticle } from "../../../_components/blog-pages";
import { getBlogSlugs, getPost } from "../../../_lib/blog";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getBlogSlugs();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost("zh", slug);
  if (!post) return {};
  const title = post.title;
  const description = post.description;
  return {
    title,
    description,
    alternates: {
      canonical: `/zh/blog/${slug}`,
      languages: { en: `https://cosyment.com/blog/${slug}`, "zh-CN": `https://cosyment.com/zh/blog/${slug}` }
    },
    openGraph: {
      title: `${title} | Cosyment`,
      description,
      url: `/zh/blog/${slug}`,
      locale: "zh_CN",
      alternateLocale: ["en_US"],
      type: "article",
      publishedTime: post.date,
      authors: ["https://cosyment.com/"]
    },
    twitter: { card: "summary_large_image", title, description, images: ["/social-card"] }
  };
}

export default async function ChineseBlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost("zh", slug);
  if (!post) notFound();
  return <BlogArticle locale="zh" post={post} />;
}
