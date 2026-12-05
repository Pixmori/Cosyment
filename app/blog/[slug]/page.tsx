import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticle } from "../../_components/blog-pages";
import { getBlogSlugs, getPost } from "../../_lib/blog";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getBlogSlugs();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost("en", slug);
  if (!post) return {};
  const title = post.title;
  const description = post.description;
  return {
    title,
    description,
    alternates: {
      canonical: `/blog/${slug}`,
      languages: { en: `https://cosyment.com/blog/${slug}`, "zh-CN": `https://cosyment.com/zh/blog/${slug}` }
    },
    openGraph: {
      title: `${title} | Cosyment`,
      description,
      url: `/blog/${slug}`,
      locale: "en_US",
      alternateLocale: ["zh_CN"],
      type: "article",
      publishedTime: post.date,
      authors: ["https://cosyment.com/"]
    },
    twitter: { card: "summary_large_image", title, description, images: ["/social-card"] }
  };
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost("en", slug);
  if (!post) notFound();
  return <BlogArticle locale="en" post={post} />;
}
