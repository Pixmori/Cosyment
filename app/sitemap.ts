import type { MetadataRoute } from "next";
import { getPosts } from "./_lib/blog";
import { projects } from "./_lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const homePages: MetadataRoute.Sitemap = [
    {
      url: "https://cosyment.com",
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages: { en: "https://cosyment.com", "zh-CN": "https://cosyment.com/zh" } }
    },
    {
      url: "https://cosyment.com/zh",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: { languages: { en: "https://cosyment.com", "zh-CN": "https://cosyment.com/zh" } }
    }
  ];

  const projectPages: MetadataRoute.Sitemap = projects.flatMap(({ slug }) => [
    {
      url: `https://cosyment.com/projects/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: {
          en: `https://cosyment.com/projects/${slug}`,
          "zh-CN": `https://cosyment.com/zh/projects/${slug}`
        }
      }
    },
    {
      url: `https://cosyment.com/zh/projects/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: {
        languages: {
          en: `https://cosyment.com/projects/${slug}`,
          "zh-CN": `https://cosyment.com/zh/projects/${slug}`
        }
      }
    }
  ]);

  const blogPages: MetadataRoute.Sitemap = [
    {
      url: "https://cosyment.com/blog",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
      alternates: { languages: { en: "https://cosyment.com/blog", "zh-CN": "https://cosyment.com/zh/blog" } }
    },
    {
      url: "https://cosyment.com/zh/blog",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: { languages: { en: "https://cosyment.com/blog", "zh-CN": "https://cosyment.com/zh/blog" } }
    },
    ...getPosts("en").flatMap(({ slug, date }) => [
      {
        url: `https://cosyment.com/blog/${slug}`,
        lastModified: new Date(`${date}T12:00:00Z`),
        changeFrequency: "yearly" as const,
        priority: 0.75,
        alternates: {
          languages: {
            en: `https://cosyment.com/blog/${slug}`,
            "zh-CN": `https://cosyment.com/zh/blog/${slug}`
          }
        }
      },
      {
        url: `https://cosyment.com/zh/blog/${slug}`,
        lastModified: new Date(`${date}T12:00:00Z`),
        changeFrequency: "yearly" as const,
        priority: 0.7,
        alternates: {
          languages: {
            en: `https://cosyment.com/blog/${slug}`,
            "zh-CN": `https://cosyment.com/zh/blog/${slug}`
          }
        }
      }
    ])
  ];

  return [...homePages, ...projectPages, ...blogPages];
}
