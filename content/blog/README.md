# Cosyment Blog Content

Blog articles are stored as Markdown files and generated as static pages at build time.

## Add a post

Create a Markdown file in both locale folders, using the same filename (slug):

- `content/blog/en/my-article.md`
- `content/blog/zh/my-article.md`

The filename becomes the URL slug:

- `/blog/my-article`
- `/zh/blog/my-article`

Each file starts with this frontmatter:

```yaml
---
title: "Article title"
description: "A concise search and social description."
date: "2026-12-05"
category: "Android Engineering"
tags: ["Android", "Kotlin"]
readingTime: "6 min read"
featured: false
---
```

Required fields: `title`, `description`, `date`, `category`, and `readingTime`.

Use a JSON-compatible array for `tags`. Set `featured: true` to feature the article on the blog index. Keep the English and Chinese versions on the same slug so their language switch and `hreflang` links stay paired.

## Supported Markdown

The built-in renderer supports:

- Headings (`##`, `###`)
- Paragraphs, bold, italic, and inline code
- Fenced code blocks with a language label
- Ordered and unordered lists
- Blockquotes, horizontal rules, and simple pipe tables
- HTTP(S), root-relative, and hash links

No CMS, database, or extra runtime dependency is required. A new Markdown post is picked up by the next production build and included in the sitemap automatically.
