export type Locale = "en" | "zh";
export const topics = [
  { id: "ai", en: "AI", zh: "人工智能" },
  { id: "technology", en: "Technology", zh: "科技" },
  { id: "internet", en: "Internet", zh: "互联网" },
  { id: "reviews", en: "Product reviews", zh: "产品体验" },
  { id: "future", en: "Future trends", zh: "未来趋势" },
  { id: "developer", en: "Developer notes", zh: "开发者笔记" }
] as const;
export type Topic = typeof topics[number]["id"];
export type Summary = { slug: string; title: string; description: string; date: string; category: string; tags: string[]; readingTime: string; topic?: string; cover?: string; coverAlt?: string };
export const topicFor = (post: Summary) => topics.find(t => t.id === post.topic) ?? topics[5];
export const articleHref = (locale: Locale, slug: string) => (locale === "zh" ? "/zh" : "") + "/blog/" + slug;
export const feedHref = (locale: Locale) => locale === "zh" ? "/zh/feed.xml" : "/feed.xml";
export const brandTitle = { en: "Cosyment — AI, Technology & the Internet", zh: "Cosyment — AI、科技与互联网" };
export const brandDescription = { en: "Independent perspectives on AI, technology, internet culture, digital products and the ideas shaping what comes next. Built by Pixmori.", zh: "独立观察 AI、科技、互联网与数字产品，关注正在发生的变化，以及它们如何影响我们的生活。由 Pixmori 创建。" };
export const channels = [
 { name: "掘金", handle: "Cosyment", group: "zh" },
 { name: "知乎", href: "https://www.zhihu.com/people/cosyment", group: "zh" },
 { name: "CSDN", href: "https://blog.csdn.net/hechao_492240640", group: "zh" },
 { name: "SegmentFault", href: "https://segmentfault.com/u/cosyment", group: "zh" },
 { name: "微信公众号", handle: "HiveCinema", group: "zh" },
 { name: "Dev.to", href: "https://dev.to/cosyment", group: "en" },
 { name: "Hashnode", href: "https://cosyment.hashnode.dev", group: "en" },
 { name: "Medium", href: "https://medium.com/@cosyment", group: "en" },
 { name: "Indie Hackers", handle: "cosyment", group: "en" },
 { name: "Substack", href: "https://cosyment.substack.com", group: "en" }
] as const;
