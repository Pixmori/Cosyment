import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export type BlogLocale = "en" | "zh";

export type BlogPost = {
  slug: string;
  locale: BlogLocale;
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  readingTime: string;
  featured: boolean;
  content: string;
};

const CONTENT_ROOT = join(process.cwd(), "content", "blog");

function unquote(value: string): string {
  const trimmed = value.trim();
  if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
    try { return JSON.parse(trimmed) as string; } catch { return trimmed.slice(1, -1); }
  }
  return trimmed.replace(/^['"]|['"]$/g, "");
}

function parsePost(filePath: string, locale: BlogLocale, slug: string): BlogPost {
  const raw = readFileSync(filePath, "utf8").replace(/^\uFEFF/, "");
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error(`Missing Markdown frontmatter: ${filePath}`);

  const fields: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const separator = line.indexOf(":");
    if (separator < 1) continue;
    fields[line.slice(0, separator).trim()] = line.slice(separator + 1).trim();
  }

  let tags: string[] = [];
  try {
    const parsed: unknown = JSON.parse(fields.tags ?? "[]");
    if (Array.isArray(parsed)) tags = parsed.filter((tag): tag is string => typeof tag === "string");
  } catch {
    tags = [];
  }

  const required = ["title", "description", "date", "category", "readingTime"];
  for (const key of required) {
    if (!fields[key]) throw new Error(`Missing "${key}" in Markdown frontmatter: ${filePath}`);
  }

  return {
    slug,
    locale,
    title: unquote(fields.title),
    description: unquote(fields.description),
    date: unquote(fields.date),
    category: unquote(fields.category),
    tags,
    readingTime: unquote(fields.readingTime),
    featured: fields.featured === "true",
    content: match[2].trim()
  };
}

export function getPosts(locale: BlogLocale): BlogPost[] {
  const directory = join(CONTENT_ROOT, locale);
  return readdirSync(directory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => parsePost(join(directory, file), locale, file.replace(/\.md$/, "")))
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export function getPost(locale: BlogLocale, slug: string): BlogPost | undefined {
  return getPosts(locale).find((post) => post.slug === slug);
}

export function getBlogSlugs(): { slug: string }[] {
  return getPosts("en").map(({ slug }) => ({ slug }));
}
