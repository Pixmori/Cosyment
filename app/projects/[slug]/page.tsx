import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetail from "../../_components/project-detail";
import { getProject, projects } from "../../_lib/projects";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = project.title;
  const socialTitle = `${project.title} | Cosyment`;
  const description = project.summary.en;
  return {
    title,
    description,
    alternates: {
      canonical: `/projects/${slug}`,
      languages: {
        en: `https://cosyment.com/projects/${slug}`,
        "zh-CN": `https://cosyment.com/zh/projects/${slug}`
      }
    },
    openGraph: { title: socialTitle, description, url: `/projects/${slug}`, locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: ["/social-card"] }
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return <ProjectDetail project={project} locale="en" />;
}
