export type Locale = "en" | "zh";

export type Project = {
  slug: string;
  title: string;
  category: string;
  status: string;
  stack: string[];
  summary: Record<Locale, string>;
  overview: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "modelify",
    title: "Modelify",
    category: "AI · E-COMMERCE",
    status: "LIVE",
    stack: ["AI", "E-commerce", "Product imagery"],
    summary: {
      en: "AI-powered fashion product imagery and virtual try-on for online sellers.",
      zh: "面向电商卖家的 AI 商品图片与虚拟试穿产品。"
    },
    overview: {
      en: "Modelify helps online sellers create fashion product imagery with AI. It focuses on virtual try-on and product visuals that make it easier to present apparel online.",
      zh: "Modelify 帮助在线卖家使用 AI 创建时尚商品图片，重点围绕虚拟试穿与商品视觉呈现，让服装产品在线展示更加直观。"
    },
    highlights: {
      en: ["AI-powered fashion product imagery", "Virtual try-on for e-commerce products", "Built around the workflow of online sellers"],
      zh: ["AI 时尚商品图片生成", "面向电商商品的虚拟试穿", "围绕在线卖家的商品展示工作流设计"]
    },
    links: [{ label: "Visit Modelify", href: "https://modelify.fit" }]
  },
  {
    slug: "modelify-studio",
    title: "Modelify Studio",
    category: "OPEN SOURCE · AI",
    status: "EARLY DEVELOPMENT",
    stack: ["Next.js", "TypeScript", "AI"],
    summary: {
      en: "An independent, self-hostable AI fashion photography studio for e-commerce.",
      zh: "面向电商的独立、可自托管 AI 时尚摄影工作室。"
    },
    overview: {
      en: "Modelify Studio is an open-source project exploring a self-hostable workspace for AI fashion photography. Its architecture is designed to remain provider-neutral, and the project is released under the Apache 2.0 license.",
      zh: "Modelify Studio 是一个开源项目，正在探索可自托管的 AI 时尚摄影工作空间。项目采用尽量保持服务提供商中立的架构，并以 Apache 2.0 许可证发布。"
    },
    highlights: {
      en: ["Self-hostable AI fashion photography workspace", "Provider-neutral architecture", "Apache 2.0 open-source license"],
      zh: ["支持自托管的 AI 时尚摄影工作空间", "服务提供商中立的架构设计", "Apache 2.0 开源许可证"]
    },
    links: [{ label: "GitHub repository", href: "https://github.com/Pixmori/Modelify-Studio" }]
  },
  {
    slug: "tubesavely",
    title: "TubeSavely",
    category: "FLUTTER · MULTI-PLATFORM",
    status: "PUBLIC REPOSITORY",
    stack: ["Flutter", "Dart", "Multi-platform"],
    summary: {
      en: "A cross-platform media utility project spanning mobile and desktop clients.",
      zh: "覆盖移动端与桌面端的跨平台媒体工具项目。"
    },
    overview: {
      en: "TubeSavely is a cross-platform media utility project. Its public client repository is built with Flutter and Dart, with work spanning mobile and desktop experiences.",
      zh: "TubeSavely 是一个跨平台媒体工具项目。其公开客户端仓库使用 Flutter 与 Dart 构建，覆盖移动端和桌面端体验。"
    },
    highlights: {
      en: ["Cross-platform client project", "Flutter and Dart codebase", "Part of a wider web and backend project ecosystem"],
      zh: ["跨平台客户端项目", "基于 Flutter 与 Dart 构建", "与 Web 前端及后端组成完整项目体系"]
    },
    links: [{ label: "GitHub repository", href: "https://github.com/Pixmori/TubeSavely" }]
  },
  {
    slug: "tubesavely-web",
    title: "TubeSavely Web",
    category: "WEB · FRONTEND",
    status: "PUBLIC REPOSITORY",
    stack: ["Vue 3", "TypeScript", "Vite"],
    summary: {
      en: "A responsive browser-based interface for the TubeSavely project ecosystem.",
      zh: "TubeSavely 项目的响应式浏览器端界面。"
    },
    overview: {
      en: "TubeSavely Web is the browser-based frontend for the TubeSavely ecosystem. The public repository uses Vue 3, TypeScript, and Vite.",
      zh: "TubeSavely Web 是 TubeSavely 项目的浏览器端前端。公开仓库使用 Vue 3、TypeScript 与 Vite 构建。"
    },
    highlights: {
      en: ["Responsive browser-based interface", "Vue 3 and TypeScript frontend", "Vite-powered development setup"],
      zh: ["响应式浏览器端界面", "基于 Vue 3 与 TypeScript", "使用 Vite 构建开发环境"]
    },
    links: [{ label: "GitHub repository", href: "https://github.com/Pixmori/TubeSavely-Vue" }]
  },
  {
    slug: "tubesavely-server",
    title: "TubeSavely Server",
    category: "BACKEND · API",
    status: "PUBLIC REPOSITORY",
    stack: ["Python", "FastAPI"],
    summary: {
      en: "The backend API for media parsing, task processing, accounts, and delivery workflows.",
      zh: "负责媒体解析、任务处理、账户与分发流程的后端 API。"
    },
    overview: {
      en: "TubeSavely Server provides the backend API layer for the TubeSavely project, covering media parsing, task processing, account-related capabilities, and delivery workflows. The public repository is built with Python and FastAPI.",
      zh: "TubeSavely Server 为 TubeSavely 项目提供后端 API，涉及媒体解析、任务处理、账户相关能力与文件分发流程。公开仓库使用 Python 与 FastAPI 构建。"
    },
    highlights: {
      en: ["Media parsing API", "Task processing workflows", "Account and delivery-related backend capabilities"],
      zh: ["媒体解析 API", "任务处理流程", "账户及文件分发相关后端能力"]
    },
    links: [{ label: "GitHub repository", href: "https://github.com/Pixmori/TubeSavely-Server" }]
  },
  {
    slug: "mobile-products",
    title: "Mobile Products",
    category: "ANDROID · FLUTTER",
    status: "PUBLIC PROJECTS",
    stack: ["Android", "Kotlin", "Flutter"],
    summary: {
      en: "A collection of public mobile application projects and experiments.",
      zh: "一组公开的移动应用项目与开发实验。"
    },
    overview: {
      en: "This collection brings together selected public mobile repositories, from media playback to wallpapers and small product experiments. Each repository has its own scope and development history.",
      zh: "这里汇集了部分公开的移动端仓库，涵盖媒体播放、壁纸与小型产品实验。每个仓库都有独立的项目范围与开发历程。"
    },
    highlights: {
      en: ["iMovie — media playback project", "Halo Wallpaper — wallpaper project", "Woodenfish — a focused mobile app experiment"],
      zh: ["iMovie —— 媒体播放项目", "Halo Wallpaper —— 壁纸项目", "Woodenfish —— 专注型移动应用实验"]
    },
    links: [
      { label: "iMovie", href: "https://github.com/Pixmori/iMovie" },
      { label: "Halo Wallpaper", href: "https://github.com/Pixmori/Halo-Wallpaper" },
      { label: "Woodenfish", href: "https://github.com/Pixmori/Woodenfish" }
    ]
  }
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
