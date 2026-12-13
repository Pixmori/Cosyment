export type Locale = "en" | "zh";

export type Project = {
  slug: string;
  title: string;
  category: Record<Locale, string>;
  status: Record<Locale, string>;
  stack: Record<Locale, string[]>;
  summary: Record<Locale, string>;
  overview: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  links: { label: Record<Locale, string>; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "modelify",
    title: "Modelify",
    category: { en: "AI · E-COMMERCE", zh: "AI · 电商" },
    status: { en: "LIVE", zh: "已上线" },
    stack: { en: ["AI image generation", "E-commerce", "Shopify"], zh: ["AI 图片生成", "电商", "Shopify"] },
    summary: {
      en: "An AI fashion imagery platform that helps apparel sellers turn garment photos into model-ready product visuals, manage generations, and bring results into their store workflow.",
      zh: "面向服装电商的 AI 商品视觉平台，将服装实拍图转化为模特展示图，并支持生成结果管理与 Shopify 商品工作流。"
    },
    overview: {
      en: "Modelify is an AI-powered fashion content SaaS built for online clothing sellers. Instead of arranging a traditional shoot for every product, sellers can upload garment photos, choose model presets and generation options, then create product imagery for their storefronts. The product brings generation and day-to-day asset management into one workflow, with single-image and batch generation, multi-angle Lookbooks, downloadable results, and Collections. Shopify custom-app integration lets eligible stores connect their catalog workflow and sync generated images back to products.",
      zh: "Modelify 是一款面向服装电商卖家的 AI 时尚内容 SaaS。卖家无需为每件商品都安排传统影棚拍摄，可以上传服装图片、选择模特预设与生成选项，创建适合线上商品展示的视觉素材。平台将图片生成与日常素材管理整合到同一工作流，支持单图与批量生成、多角度 Lookbook、结果下载及 Collections 管理。符合套餐权限的商家还可以通过 Shopify 自定义应用连接店铺，并将生成图片同步回商品。"
    },
    highlights: {
      en: [
        "Turn flat-lay and mannequin garment photos into AI model imagery for product pages and campaigns",
        "Choose model presets and generation options, then create single images or batch results",
        "Build multi-angle Lookbooks and organize generated assets in Collections",
        "Connect eligible Shopify stores and sync generated imagery to product listings"
      ],
      zh: [
        "将服装平铺图、假人图等素材转化为适合商品页和营销场景的 AI 模特图片",
        "选择模特预设与生成选项，支持单图和批量生成",
        "创建多角度 Lookbook，并通过 Collections 管理生成素材",
        "连接符合条件的 Shopify 店铺，将生成图片同步至商品"
      ]
    },
    links: [
      { label: { en: "Visit Modelify", zh: "访问 Modelify 官网" }, href: "https://modelify.fit" },
      { label: { en: "Explore the gallery", zh: "查看生成效果" }, href: "https://modelify.fit/gallery" },
      { label: { en: "Photoshoot cost calculator", zh: "商拍成本计算器" }, href: "https://modelify.fit/tools/photoshoot-cost-calculator" }
    ]
  },
  {
    slug: "modelify-studio",
    title: "Modelify Studio",
    category: { en: "OPEN SOURCE · AI RESOURCES", zh: "开源 · AI 资源" },
    status: { en: "INCREMENTAL DEVELOPMENT", zh: "持续建设中" },
    stack: { en: ["Open source", "AI fashion photography", "E-commerce resources"], zh: ["开源", "AI 时尚摄影", "电商资源"] },
    summary: {
      en: "An open-source companion to Modelify, collecting practical fashion-imagery guides, reusable prompts, examples, and lightweight tools for developers and e-commerce teams.",
      zh: "Modelify 的开源配套项目，整理 AI 时尚摄影指南、可复用提示词、实践示例与轻量工具，服务开发者和电商团队。"
    },
    overview: {
      en: "Modelify Studio is the open-source resource and developer project around the Modelify product. It is a place for practical guides, reusable prompt collections, visual references, quality checklists, lightweight image-preparation tools, and reproducible e-commerce examples. It is intentionally not a second image-generation SaaS and does not attempt to recreate Modelify's hosted generation engine, model library, job infrastructure, accounts, or billing. Resources are added incrementally and are considered available only when their files and instructions are present in the repository.",
      zh: "Modelify Studio 是围绕 Modelify 产品建设的开源资源与开发者项目，主要沉淀实用指南、可复用提示词、视觉参考、质量检查清单、轻量图片处理工具，以及可复现的电商场景示例。它并不是另一套独立的 AI 图片生成 SaaS，也不重复建设 Modelify 托管的生成引擎、模型库、任务基础设施、账户或计费系统。项目会逐步补充内容，只有仓库中已经提供文件和使用说明的资源才视为可用。"
    },
    highlights: {
      en: [
        "Practical guides and visual references for AI fashion and e-commerce photography",
        "Reusable prompt collections organized around product-photography use cases",
        "Lightweight image preparation and validation utilities",
        "Examples, workflows, and before-and-after showcases; Apache 2.0 licensed"
      ],
      zh: [
        "面向 AI 时尚摄影与电商商品图片的实用指南和视觉参考",
        "围绕商品摄影场景整理的可复用提示词集合",
        "轻量级图片准备与质量检查工具",
        "实践示例、工作流和前后效果展示，采用 Apache 2.0 许可证"
      ]
    },
    links: [
      { label: { en: "GitHub repository", zh: "GitHub 仓库" }, href: "https://github.com/Pixmori/Modelify-Studio" },
      { label: { en: "Modelify product", zh: "Modelify 产品" }, href: "https://modelify.fit" }
    ]
  },
  {
    slug: "tubesavely",
    title: "TubeSavely",
    category: { en: "FLUTTER · MULTI-PLATFORM", zh: "FLUTTER · 跨平台" },
    status: { en: "OPEN SOURCE", zh: "开源项目" },
    stack: { en: ["Flutter", "Dart", "FFmpeg"], zh: ["Flutter", "Dart", "FFmpeg"] },
    summary: {
      en: "A free, open-source media downloader for iOS, Android, Windows, macOS, and Linux, with support for more than 1,800 video and social platforms.",
      zh: "免费开源的跨平台媒体下载工具，覆盖 iOS、Android、Windows、macOS 和 Linux，支持 1,800 多个视频及社交平台。"
    },
    overview: {
      en: "TubeSavely is the native cross-platform client in a wider media-download ecosystem. Built with Flutter and Dart, it brings URL parsing and media downloads to phones and desktop systems through one shared application. Users can inspect available video and audio formats, choose a suitable quality, and manage account-linked download history. Desktop builds also include FFmpeg-powered media conversion and compression, making the app useful beyond simply saving a file.",
      zh: "TubeSavely 是一套媒体下载项目中的原生跨平台客户端，使用 Flutter 与 Dart 构建，通过同一套应用覆盖手机和桌面系统。用户可以粘贴媒体链接、查看可用的视频与音频格式、选择合适的清晰度，并管理与账户关联的下载记录。桌面版本还集成 FFmpeg 媒体转换与压缩能力，让它不只是一个简单的文件下载器。"
    },
    highlights: {
      en: [
        "One Flutter codebase for iOS, Android, Windows, macOS, and Linux",
        "Parses media from 1,800+ supported sites, including YouTube, TikTok, Douyin, and Bilibili",
        "Choose available video resolutions or extract audio where supported by the source",
        "Desktop video conversion and compression powered by FFmpeg",
        "Free and open source, with account-linked download history"
      ],
      zh: [
        "一套 Flutter 代码覆盖 iOS、Android、Windows、macOS 和 Linux",
        "通过 1,800 多个受支持的网站解析媒体，包括 YouTube、TikTok、抖音和哔哩哔哩",
        "根据源站提供的格式选择视频清晰度，或在支持时提取音频",
        "桌面端集成 FFmpeg，支持视频格式转换与压缩",
        "免费开源，并提供与账户关联的下载记录"
      ]
    },
    links: [
      { label: { en: "GitHub repository", zh: "GitHub 仓库" }, href: "https://github.com/Pixmori/TubeSavely" },
      { label: { en: "View releases", zh: "查看版本发布" }, href: "https://github.com/Pixmori/TubeSavely/releases" }
    ]
  },
  {
    slug: "tubesavely-web",
    title: "TubeSavely-Web",
    category: { en: "WEB · FRONTEND", zh: "WEB · 前端" },
    status: { en: "LIVE · OPEN SOURCE", zh: "已上线 · 开源" },
    stack: { en: ["Vue 3", "TypeScript", "Vite", "Pinia"], zh: ["Vue 3", "TypeScript", "Vite", "Pinia"] },
    summary: {
      en: "The official browser client for TubeSavely: paste a media URL, inspect available formats, choose video or audio, and download through the backend.",
      zh: "TubeSavely 官方 Web 客户端：粘贴媒体链接、查看可用格式、选择视频或音频，并通过后端完成下载。"
    },
    overview: {
      en: "TubeSavely Web is the responsive browser experience for the TubeSavely ecosystem. Built with Vue 3, TypeScript, and Vite, it lets visitors paste a supported media URL, inspect the formats returned by the parsing service, choose an available resolution or audio option, and start a download. Account sign-in connects activity to download history, while responsive layouts and light/dark themes make the client usable across mobile and desktop browsers. The frontend communicates with the separate TubeSavely-Backend API rather than performing extraction itself.",
      zh: "TubeSavely Web 是 TubeSavely 生态中的浏览器端体验，基于 Vue 3、TypeScript 和 Vite 构建。用户可以粘贴受支持的媒体链接，查看解析服务返回的格式，选择可用清晰度或音频选项并开始下载。登录后可以关联账户与下载历史；响应式布局和明暗主题则让它适用于手机及桌面浏览器。前端通过独立的 TubeSavely-Backend API 完成解析与下载，不在浏览器中自行承担媒体提取工作。"
    },
    highlights: {
      en: [
        "URL-based parsing with available video, audio, resolution, and format options",
        "Download supported HD formats, including 1080p, 2K, or 4K when the source provides them",
        "Account sign-in and download history",
        "Responsive mobile/desktop interface with light and dark themes",
        "Vue 3 Composition API, Pinia, Vue Router, and Axios"
      ],
      zh: [
        "通过 URL 解析媒体，并展示可用的视频、音频、清晰度和格式选项",
        "根据源站支持情况下载 1080p、2K 或 4K 等高清格式",
        "支持账户登录与下载历史",
        "适配手机和桌面浏览器，并提供明暗主题",
        "采用 Vue 3 Composition API、Pinia、Vue Router 与 Axios"
      ]
    },
    links: [
      { label: { en: "Open TubeSavely", zh: "打开 TubeSavely" }, href: "https://tubesavely.com" },
      { label: { en: "GitHub repository", zh: "GitHub 仓库" }, href: "https://github.com/Pixmori/TubeSavely-Web" }
    ]
  },
  {
    slug: "tubesavely-backend",
    title: "TubeSavely-Backend",
    category: { en: "BACKEND · API", zh: "后端 · API" },
    status: { en: "PUBLIC REPOSITORY", zh: "公开仓库" },
    stack: { en: ["Python 3.13", "FastAPI", "yt-dlp", "PostgreSQL", "MySQL", "Redis", "Docker"], zh: ["Python 3.13", "FastAPI", "yt-dlp", "PostgreSQL", "MySQL", "Redis", "Docker"] },
    summary: {
      en: "The API and processing layer behind TubeSavely, responsible for multi-platform media extraction, download tasks, authenticated delivery, and FFmpeg processing.",
      zh: "TubeSavely 的 API 与任务处理层，负责多平台媒体提取、下载任务、鉴权交付以及 FFmpeg 媒体处理。"
    },
    overview: {
      en: "TubeSavely-Backend is the service layer shared by the web and native clients. Built with Python and FastAPI, it uses yt-dlp and platform-specific extraction logic to parse supported media, expose available formats, and coordinate download requests. Background workflows handle media delivery and FFmpeg-based conversion or compression. The service also provides OAuth2/JWT authentication, account-linked history, and Redis-backed rate limiting, with PostgreSQL or MySQL for persistent application data. Docker and Docker Compose support repeatable deployment. Parsing and downloads are designed to be free to use without credit deductions or paid subscriptions.",
      zh: "TubeSavely-Backend 是 Web 与原生客户端共用的服务端。它基于 Python 和 FastAPI，结合 yt-dlp 及平台专用提取逻辑解析受支持的媒体、返回可用格式，并协调下载请求。后台任务负责媒体交付，以及基于 FFmpeg 的转换和压缩处理。服务还提供 OAuth2/JWT 身份认证、账户关联的历史记录和基于 Redis 的请求限流，使用 PostgreSQL 或 MySQL 保存应用数据，并通过 Docker 与 Docker Compose 支持可重复部署。媒体解析与下载按免费使用模式设计，不扣除积分，也不要求付费订阅。"
    },
    highlights: {
      en: [
        "Multi-platform extraction powered by yt-dlp, with support for 1,800+ sites",
        "FastAPI endpoints for parsing, format selection, and authenticated downloads",
        "Background task orchestration and FFmpeg media processing",
        "OAuth2/JWT authentication and account-linked activity history",
        "PostgreSQL/MySQL persistence, Redis rate limiting, and Docker Compose deployment"
      ],
      zh: [
        "基于 yt-dlp 的多平台媒体提取，支持 1,800 多个网站",
        "通过 FastAPI 提供解析、格式选择与鉴权下载接口",
        "后台任务编排及 FFmpeg 媒体处理",
        "OAuth2/JWT 身份认证与账户关联的活动历史",
        "PostgreSQL/MySQL 数据持久化、Redis 请求限流及 Docker Compose 部署"
      ]
    },
    links: [
      { label: { en: "GitHub repository", zh: "GitHub 仓库" }, href: "https://github.com/Pixmori/TubeSavely-Backend" },
      { label: { en: "API documentation", zh: "API 文档" }, href: "https://tube-savely-server.vercel.app/docs" }
    ]
  },
  {
    slug: "mobile-products",
    title: "Mobile Products",
    category: { en: "ANDROID · FLUTTER", zh: "ANDROID · FLUTTER" },
    status: { en: "PUBLIC PROJECTS", zh: "公开项目" },
    stack: { en: ["Android", "Flutter", "Kotlin", "LibVLC"], zh: ["Android", "Flutter", "Kotlin", "LibVLC"] },
    summary: {
      en: "A collection of native Android and Flutter products spanning private image processing, live wallpapers, media playback and focused everyday utilities.",
      zh: "原生 Android 与 Flutter 产品集合，涵盖离线图片隐私处理、动态壁纸、媒体播放和日常轻量工具。"
    },
    overview: {
      en: "This collection brings together small, focused mobile products with different use cases. LitePix focuses on offline image compression and privacy, while Vistara combines static and live video wallpapers in Jetpack Compose. iMovie is an Android movie player built around LibVLC. Halo Wallpaper explores a categorized wallpaper library with high-definition still and dynamic wallpapers. Woodenfish is a lightweight Flutter app built around tap-triggered wooden-fish sounds and a counter. Together they reflect practical work across native Android development, media playback, visual content, and cross-platform Flutter.",
      zh: "这里汇集了几款定位明确的移动应用。LitePix 专注离线图片压缩与隐私保护，Vistara 使用 Jetpack Compose 提供静态与动态视频壁纸；iMovie 是基于 LibVLC 的 Android 影视播放器；Halo Wallpaper 围绕分类壁纸库展开，提供高清静态与动态壁纸内容；Woodenfish 则是一款轻量 Flutter 电子木鱼应用，通过点击播放木鱼音效并记录次数。它们体现了原生 Android、媒体播放、视觉内容和 Flutter 跨平台开发等不同方向的实践。"
    },
    highlights: {
      en: [
        "LitePix — offline image compression and EXIF privacy",
        "Vistara — native Compose photo and live video wallpapers",
        "iMovie — an Android movie player using LibVLC for media playback",
        "Halo Wallpaper — categorized high-definition still and live wallpaper collections",
        "Woodenfish — a Flutter digital wooden fish with tap sounds and a counter",
        "Separate, focused repositories that can be explored and built independently"
      ],
      zh: [
        "LitePix —— 离线图片压缩与 EXIF 隐私保护",
        "Vistara —— 原生 Compose 图片与动态视频壁纸",
        "iMovie —— 使用 LibVLC 实现媒体播放的 Android 影视播放器",
        "Halo Wallpaper —— 提供分类高清静态壁纸与动态壁纸",
        "Woodenfish —— 点击播放音效并计数的 Flutter 电子木鱼",
        "各项目独立维护，可分别查看源码与构建"
      ]
    },
    links: [
      { label: { en: "LitePix", zh: "LitePix" }, href: "https://github.com/Pixmori/LitePix" },
      { label: { en: "Vistara", zh: "Vistara" }, href: "https://github.com/Pixmori/Vistara" },
      { label: { en: "iMovie", zh: "iMovie" }, href: "https://github.com/Pixmori/iMovie" },
      { label: { en: "Halo Wallpaper", zh: "Halo Wallpaper" }, href: "https://github.com/Pixmori/Halo-Wallpaper" },
      { label: { en: "Woodenfish", zh: "Woodenfish" }, href: "https://github.com/Pixmori/Woodenfish" }
    ]
  },
{
  "slug": "litepix",
  "title": "LitePix",
  "category": {
    "en": "ANDROID · IMAGE UTILITIES",
    "zh": "ANDROID · 图片工具"
  },
  "status": {
    "en": "OPEN SOURCE · MIT",
    "zh": "开源 · MIT"
  },
  "stack": {
    "en": [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "ExifInterface"
    ],
    "zh": [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "ExifInterface"
    ]
  },
  "summary": {
    "en": "An offline-first Android image compressor and EXIF privacy tool with a refined darkroom-inspired interface.",
    "zh": "一款采用暗房视觉风格的 Android 离线图片压缩与 EXIF 隐私保护工具。"
  },
  "overview": {
    "en": "LitePix combines batch image compression, before-and-after inspection and metadata privacy in one native Android app. All image processing runs locally using Android platform APIs, without network permissions, ads or analytics. Users can select up to 20 photos, adjust quality and resolution, set target file sizes and export JPEG, PNG or WebP. The Privacy Vault supports selective EXIF removal and visual redaction, while Darkroom Lab provides local export statistics and reusable compression recipes.",
    "zh": "LitePix 将批量图片压缩、前后效果对比和元数据隐私保护整合到原生 Android 应用中。图片处理全部通过 Android 平台 API 在设备本地完成，无网络权限、广告或分析 SDK。用户可选择最多 20 张照片，调整质量、分辨率和目标文件大小，并导出 JPEG、PNG 或 WebP。Privacy Vault 支持选择性清除 EXIF 和视觉遮挡，Darkroom Lab 提供本地导出统计及可复用压缩方案。"
  },
  "highlights": {
    "en": [
      "Batch compression with draggable comparison and 1:1 loupe",
      "Quality, resolution and per-photo size targets",
      "Selective EXIF scrubbing and on-device visual redaction",
      "Local export statistics, compression recipes and three themes",
      "MIT-licensed Kotlin and Compose project"
    ],
    "zh": [
      "批量压缩、可拖动前后对比及 1:1 放大镜",
      "质量、分辨率及单张图片目标大小控制",
      "选择性清除 EXIF 与本地视觉遮挡",
      "本地导出统计、压缩方案及三种主题",
      "采用 MIT 许可证的 Kotlin 与 Compose 项目"
    ]
  },
  "links": [
    {
      "label": {
        "en": "GitHub repository",
        "zh": "GitHub 仓库"
      },
      "href": "https://github.com/Pixmori/LitePix"
    }
  ]
},
{
  "slug": "vistara",
  "title": "Vistara",
  "category": {
    "en": "ANDROID · WALLPAPERS",
    "zh": "ANDROID · 壁纸应用"
  },
  "status": {
    "en": "OPEN SOURCE · APACHE 2.0",
    "zh": "开源 · Apache 2.0"
  },
  "stack": {
    "en": [
      "Kotlin",
      "Jetpack Compose",
      "Hilt",
      "Room",
      "Media3",
      "Retrofit"
    ],
    "zh": [
      "Kotlin",
      "Jetpack Compose",
      "Hilt",
      "Room",
      "Media3",
      "Retrofit"
    ]
  },
  "summary": {
    "en": "A native Android photo and live-video wallpaper app with discovery, search, favorites, downloads and editing.",
    "zh": "原生 Android 图片与动态视频壁纸应用，支持内容发现、搜索、收藏、下载和编辑。"
  },
  "overview": {
    "en": "Vistara is a Jetpack Compose wallpaper application combining static and live video wallpaper experiences. Its public codebase demonstrates modern Android engineering across Hilt dependency injection, Room persistence, Retrofit networking, Media3 playback and a dedicated live wallpaper service. The app also includes Google Sign-In and Google Play Billing integration for subscriptions and diamond purchases. External content providers and optional services require their own configuration.",
    "zh": "Vistara 是基于 Jetpack Compose 构建的静态图片与动态视频壁纸应用。公开源码涵盖 Hilt 依赖注入、Room 数据持久化、Retrofit 网络访问、Media3 播放及独立动态壁纸服务等现代 Android 工程实践。应用还集成 Google 登录与 Google Play Billing 订阅及钻石购买功能，外部内容源及可选服务需自行配置。"
  },
  "highlights": {
    "en": [
      "Static and live video wallpaper browsing",
      "Search, favorites, local downloads and image editing",
      "Media3 playback and live wallpaper service",
      "Compose, Hilt, Room and Retrofit architecture",
      "Google Sign-In and Play Billing integration"
    ],
    "zh": [
      "静态图片与动态视频壁纸浏览",
      "搜索、收藏、本地下载与图片编辑",
      "Media3 播放及动态壁纸服务",
      "Compose、Hilt、Room 和 Retrofit 架构",
      "Google 登录与 Play Billing 集成"
    ]
  },
  "links": [
    {
      "label": {
        "en": "GitHub repository",
        "zh": "GitHub 仓库"
      },
      "href": "https://github.com/Pixmori/Vistara"
    },
    {
      "label": {
        "en": "Google Play",
        "zh": "Google Play 下载"
      },
      "href": "https://play.google.com/store/apps/details?id=com.vistara.aestheticwalls"
    }
  ]
},
{
  "slug": "imovie",
  "title": "iMovie",
  "category": {
    "en": "ANDROID · MEDIA",
    "zh": "ANDROID · 媒体"
  },
  "status": {
    "en": "PUBLIC REPOSITORY",
    "zh": "公开仓库"
  },
  "stack": {
    "en": [
      "Kotlin",
      "Android",
      "LibVLC"
    ],
    "zh": [
      "Kotlin",
      "Android",
      "LibVLC"
    ]
  },
  "summary": {
    "en": "A native Android movie player built around LibVLC.",
    "zh": "基于 LibVLC 的原生 Android 影视播放器。"
  },
  "overview": {
    "en": "iMovie explores native Android media playback using bundled LibVLC sources. The public repository provides the application code and build configuration, with third-party SDK setup required for a complete local build.",
    "zh": "iMovie 围绕原生 Android 媒体播放展开，集成 LibVLC 源码，公开应用代码与构建配置。完整本地构建需要按仓库说明配置第三方 SDK。"
  },
  "highlights": {
    "en": [
      "Native Android playback",
      "LibVLC integration",
      "Independent Gradle build and release signing"
    ],
    "zh": [
      "原生 Android 播放",
      "LibVLC 集成",
      "独立 Gradle 构建与发布签名"
    ]
  },
  "links": [
    {
      "label": {
        "en": "GitHub repository",
        "zh": "GitHub 仓库"
      },
      "href": "https://github.com/Pixmori/iMovie"
    }
  ]
},
{
  "slug": "halo-wallpaper",
  "title": "Halo Wallpaper",
  "category": {
    "en": "FLUTTER · WALLPAPERS",
    "zh": "FLUTTER · 壁纸"
  },
  "status": {
    "en": "PUBLIC REPOSITORY",
    "zh": "公开仓库"
  },
  "stack": {
    "en": [
      "Flutter",
      "Dart"
    ],
    "zh": [
      "Flutter",
      "Dart"
    ]
  },
  "summary": {
    "en": "A Flutter wallpaper collection focused on high-definition imagery and themed categories.",
    "zh": "面向高清图片与主题分类的 Flutter 壁纸应用。"
  },
  "overview": {
    "en": "Halo Wallpaper brings together themed wallpaper collections, including landscapes, animals, city imagery and entertainment-inspired visuals. Its documented scope includes still and dynamic wallpaper content, with a Flutter codebase for exploring a visual browsing experience.",
    "zh": "Halo Wallpaper 汇集风景、动物、城市及影视娱乐等主题壁纸，仓库介绍涵盖静态与动态壁纸内容，以 Flutter 实现视觉内容浏览体验。"
  },
  "highlights": {
    "en": [
      "High-definition wallpaper collections",
      "Themed categories and subcategories",
      "Still and dynamic wallpaper content"
    ],
    "zh": [
      "高清壁纸集合",
      "主题分类与子分类",
      "静态及动态壁纸内容"
    ]
  },
  "links": [
    {
      "label": {
        "en": "GitHub repository",
        "zh": "GitHub 仓库"
      },
      "href": "https://github.com/Pixmori/Halo-Wallpaper"
    }
  ]
},
{
  "slug": "woodenfish",
  "title": "Woodenfish",
  "category": {
    "en": "FLUTTER · INTERACTION",
    "zh": "FLUTTER · 交互工具"
  },
  "status": {
    "en": "PUBLIC REPOSITORY",
    "zh": "公开仓库"
  },
  "stack": {
    "en": [
      "Flutter",
      "Dart"
    ],
    "zh": [
      "Flutter",
      "Dart"
    ]
  },
  "summary": {
    "en": "A focused digital wooden fish with tap-triggered sound and a counter.",
    "zh": "支持点击音效和计数的轻量 Flutter 电子木鱼。"
  },
  "overview": {
    "en": "Woodenfish is a small Flutter application that translates the wooden-fish interaction into a digital experience. Each tap triggers a sound and updates a counter. The repository includes Android build instructions and demonstrates a focused single-purpose app.",
    "zh": "Woodenfish 将木鱼敲击交互转化为数字体验，每次点击触发音效并更新计数。仓库提供 Android 构建说明，体现专注单一用途的轻量应用设计。"
  },
  "highlights": {
    "en": [
      "Tap-triggered sound",
      "Interaction counter",
      "Flutter application with documented Android builds"
    ],
    "zh": [
      "点击触发音效",
      "交互计数",
      "提供 Android 构建说明的 Flutter 应用"
    ]
  },
  "links": [
    {
      "label": {
        "en": "GitHub repository",
        "zh": "GitHub 仓库"
      },
      "href": "https://github.com/Pixmori/Woodenfish"
    }
  ]
}
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

type Localized = [string, string];
type PortfolioStory = { audience: Localized; workflow: [string[], string[]]; engineering: Localized; related: string[]; gallery?: { src: string; caption: string }[] };
export const portfolioStories: Record<string, PortfolioStory> = {
  "modelify": {
    "audience": [
      "Apparel brands, independent online stores and catalog teams that need repeatable product imagery without arranging a new shoot for every SKU.",
      "服装品牌、独立站卖家和商品运营团队，需要持续制作商品图片，而不是每个 SKU 都重新安排拍摄。"
    ],
    "workflow": [
      [
        "Upload a garment reference",
        "Choose model and generation settings",
        "Review and organize results",
        "Download or sync to eligible Shopify stores"
      ],
      [
        "上传服装参考图",
        "选择模特与生成设置",
        "审核并整理结果",
        "下载或同步至符合条件的 Shopify 店铺"
      ]
    ],
    "engineering": [
      "The product combines a web workspace, asynchronous image generation and asset management. Generation is handled as tasks rather than blocking the browser; storefront integration is separated from the image creation workflow.",
      "产品将 Web 工作台、异步图片生成和素材管理结合起来。生成过程以任务形式处理，避免阻塞浏览器；店铺集成与图片创建流程相互分离。"
    ],
    "related": [
      "modelify-studio"
    ]
  },
  "modelify-studio": {
    "audience": [
      "Developers, designers and merchants evaluating AI garment imagery, especially those who need to inspect product fidelity before publishing.",
      "面向评估 AI 服装图片的开发者、设计师及商家，尤其是发布前需要检查商品还原度的团队。"
    ],
    "workflow": [
      [
        "Choose a garment case or prompt recipe",
        "Compare reference and generated image",
        "Check silhouette, texture, seams and details",
        "Document issues before publishing"
      ],
      [
        "选择服装案例或提示词模板",
        "对比参考图与生成图",
        "检查轮廓、纹理、缝线及细节",
        "发布前记录质量问题"
      ]
    ],
    "engineering": [
      "The repository organizes guides, prompt recipes, example assets and lightweight inspection tools separately from Modelify's hosted generation service. Case studies distinguish actual Modelify outputs from synthetic teaching examples.",
      "仓库将指南、提示词模板、案例素材及轻量检查工具独立于 Modelify 托管生成服务组织。案例明确区分真实 Modelify 输出与合成教学示例。"
    ],
    "related": [
      "modelify"
    ],
    "gallery": [
      {
        "src": "https://raw.githubusercontent.com/Pixmori/Modelify-Studio/main/examples/camel-wool-coat/garment-hanger.jpg",
        "caption": "Coat reference / 大衣参考图"
      },
      {
        "src": "https://raw.githubusercontent.com/Pixmori/Modelify-Studio/main/examples/camel-wool-coat/on-model-output.jpg",
        "caption": "Modelify output / 模特生成效果"
      },
      {
        "src": "https://raw.githubusercontent.com/Pixmori/Modelify-Studio/main/examples/burgundy-satin-dress/garment-hanger.jpg",
        "caption": "Dress reference / 连衣裙参考图"
      },
      {
        "src": "https://raw.githubusercontent.com/Pixmori/Modelify-Studio/main/examples/burgundy-satin-dress/on-model-output.jpg",
        "caption": "Modelify output / 模特生成效果"
      }
    ]
  },
  "litepix": {
    "audience": [
      "Android users preparing images for email, uploads or sharing who want predictable file sizes and control over private photo metadata.",
      "需要发送邮件、上传或分享图片，同时希望控制文件大小和照片隐私信息的 Android 用户。"
    ],
    "workflow": [
      [
        "Select up to 20 photos",
        "Compare original and compressed previews",
        "Adjust size, quality and privacy options",
        "Export locally or share"
      ],
      [
        "选择最多 20 张照片",
        "对比原图与压缩效果",
        "调整大小、质量及隐私选项",
        "本地导出或分享"
      ]
    ],
    "engineering": [
      "Kotlin and Compose provide the interface; Android BitmapFactory, Bitmap and Matrix handle image processing, ExifInterface handles metadata, and MediaStore / FileProvider handle export and sharing. No native binary libraries or network permissions are required.",
      "Kotlin 与 Compose 构建界面，Android BitmapFactory、Bitmap、Matrix 处理图片，ExifInterface 管理元数据，MediaStore 与 FileProvider 负责导出及分享。无需原生二进制库或网络权限。"
    ],
    "related": [
      "vistara",
      "mobile-products"
    ],
    "gallery": [
      {
        "src": "https://raw.githubusercontent.com/Pixmori/LitePix/main/store-listing/google-play/en-US/screenshots/01-Studio-Comparison.png",
        "caption": "Studio comparison / 压缩对比"
      },
      {
        "src": "https://raw.githubusercontent.com/Pixmori/LitePix/main/store-listing/google-play/en-US/screenshots/02-Compression-Controls.png",
        "caption": "Compression controls / 压缩控制"
      },
      {
        "src": "https://raw.githubusercontent.com/Pixmori/LitePix/main/store-listing/google-play/en-US/screenshots/03-Privacy-Vault.png",
        "caption": "Privacy Vault / 隐私保护"
      },
      {
        "src": "https://raw.githubusercontent.com/Pixmori/LitePix/main/store-listing/google-play/en-US/screenshots/04-Darkroom-Lab.png",
        "caption": "Darkroom Lab / 暗房实验室"
      }
    ]
  },
  "vistara": {
    "audience": [
      "Android users personalizing their devices with static photos or live video wallpapers, and developers studying a feature-rich Compose application.",
      "面向使用静态图片或动态视频壁纸个性化设备的 Android 用户，以及研究完整 Compose 应用的开发者。"
    ],
    "workflow": [
      [
        "Browse or search wallpapers",
        "Preview and favorite a selection",
        "Download or edit the image",
        "Apply a static or live wallpaper"
      ],
      [
        "浏览或搜索壁纸",
        "预览并收藏内容",
        "下载或编辑图片",
        "设置静态或动态壁纸"
      ]
    ],
    "engineering": [
      "Compose screens work with Hilt-injected services, Room repositories, Retrofit and image-loading libraries. Media3 and a dedicated wallpaper service support live video playback; DataStore manages preferences and Play Billing handles configured purchases.",
      "Compose 界面结合 Hilt 注入、Room 仓库、Retrofit 与图片加载库。Media3 和独立壁纸服务支持动态视频播放，DataStore 管理偏好，Play Billing 处理已配置的购买流程。"
    ],
    "related": [
      "litepix",
      "mobile-products"
    ],
    "gallery": [
      {
        "src": "https://raw.githubusercontent.com/Pixmori/Vistara/dev/app/screenshots/Screenshot_20250418_185500.png",
        "caption": "App screenshot 1 / 应用截图 1"
      },
      {
        "src": "https://raw.githubusercontent.com/Pixmori/Vistara/dev/app/screenshots/Screenshot_20250418_185512.png",
        "caption": "App screenshot 2 / 应用截图 2"
      },
      {
        "src": "https://raw.githubusercontent.com/Pixmori/Vistara/dev/app/screenshots/Screenshot_20250418_185531.png",
        "caption": "App screenshot 3 / 应用截图 3"
      },
      {
        "src": "https://raw.githubusercontent.com/Pixmori/Vistara/dev/app/screenshots/Screenshot_20250418_185546.png",
        "caption": "App screenshot 4 / 应用截图 4"
      }
    ]
  },
  "tubesavely": {
    "audience": [
      "People managing media they own or have permission to download, across mobile and desktop devices.",
      "需要在手机和桌面设备上管理自己拥有或获授权下载的媒体文件的用户。"
    ],
    "workflow": [
      [
        "Submit an authorized media URL",
        "Inspect available formats",
        "Select quality and download",
        "Convert or compress locally on desktop"
      ],
      [
        "提交获授权的媒体链接",
        "查看可用格式",
        "选择清晰度并下载",
        "在桌面端转换或压缩"
      ]
    ],
    "engineering": [
      "Flutter shares the application UI across platforms, the backend exposes parsing and authenticated delivery, and desktop FFmpeg handles local conversion and compression. Source availability and supported formats vary by platform.",
      "Flutter 跨平台共享应用界面，后端提供解析与鉴权交付，桌面 FFmpeg 负责本地转换和压缩。源站可用性及格式随平台而异。"
    ],
    "related": [
      "tubesavely-web",
      "tubesavely-backend"
    ],
    "gallery": [
      {
        "src": "https://raw.githubusercontent.com/Pixmori/TubeSavely/dev/screenshots/mobile/home.png",
        "caption": "Home / 首页"
      },
      {
        "src": "https://raw.githubusercontent.com/Pixmori/TubeSavely/dev/screenshots/mobile/transfers.png",
        "caption": "Transfers / 下载任务"
      },
      {
        "src": "https://raw.githubusercontent.com/Pixmori/TubeSavely/dev/screenshots/mobile/convert.png",
        "caption": "Format conversion / 格式转换"
      },
      {
        "src": "https://raw.githubusercontent.com/Pixmori/TubeSavely/dev/screenshots/mobile/settings.png",
        "caption": "Settings / 设置"
      }
    ]
  },
  "tubesavely-web": {
    "audience": [
      "Users who prefer a browser-based media workflow without installing a native client.",
      "希望无需安装原生客户端即可在浏览器中管理获授权媒体的用户。"
    ],
    "workflow": [
      [
        "Paste a supported authorized URL",
        "Review returned audio and video formats",
        "Select an available quality",
        "Sign in and download"
      ],
      [
        "粘贴受支持且获授权的链接",
        "查看返回的音视频格式",
        "选择可用清晰度",
        "登录并下载"
      ]
    ],
    "engineering": [
      "Vue Composition API and TypeScript drive the UI, Pinia manages application state, Vue Router handles navigation, and Axios communicates with the shared backend. The web client separates API errors from media responses.",
      "Vue Composition API 与 TypeScript 构建界面，Pinia 管理状态，Vue Router 负责路由，Axios 连接共享后端。客户端区分 API 错误与媒体响应。"
    ],
    "related": [
      "tubesavely",
      "tubesavely-backend"
    ],
    "gallery": [
      { "src": "/projects/tubesavely-web-home.png", "caption": "Paste a link and download in the browser / 在浏览器粘贴链接即可下载" },
      { "src": "/projects/tubesavely-web-platforms.png", "caption": "Supported platforms at a glance / 支持平台一览" }
    ]
  },
  "tubesavely-backend": {
    "audience": [
      "Developers maintaining the shared API for TubeSavely clients or exploring modular media-service architecture.",
      "维护 TubeSavely 客户端共享 API 或研究模块化媒体服务架构的开发者。"
    ],
    "workflow": [
      [
        "Validate incoming requests",
        "Resolve supported media and formats",
        "Authorize delivery and apply rate limits",
        "Stream media and maintain account history"
      ],
      [
        "验证传入请求",
        "解析受支持的媒体与格式",
        "鉴权交付并执行限流",
        "流式返回媒体并维护账户历史"
      ]
    ],
    "engineering": [
      "FastAPI provides the HTTP layer, modular parsers support different sources, and FFmpeg handles remuxing and media processing. The current repository documents PostgreSQL and MySQL support, Redis rate limiting and JWT/OAuth2 authentication. Docker Compose supports repeatable deployment.",
      "FastAPI 提供 HTTP 接口，模块化解析器适配不同来源，FFmpeg 负责封装转换及媒体处理。当前仓库文档包含 PostgreSQL、MySQL 支持、Redis 限流及 JWT/OAuth2 认证，并通过 Docker Compose 支持可重复部署。"
    ],
    "related": [
      "tubesavely",
      "tubesavely-web"
    ]
  },
  "mobile-products": {
    "audience": [
      "Developers and visitors exploring the range of native Android and Flutter work, from everyday utilities to visual experiences.",
      "希望了解原生 Android 与 Flutter 开发实践的开发者和访客，覆盖日常工具与视觉体验。"
    ],
    "workflow": [
      [
        "Explore individual applications",
        "Review their source and feature scope",
        "Follow repository setup instructions",
        "Build or try the relevant app"
      ],
      [
        "探索独立应用",
        "查看源码与功能范围",
        "遵循仓库配置说明",
        "构建或体验对应应用"
      ]
    ],
    "engineering": [
      "The collection covers different implementation approaches: native Android media playback, Compose image and wallpaper applications, and lightweight Flutter experiences. Each repository has independent build instructions and dependencies.",
      "项目集合覆盖原生 Android 媒体播放、Compose 图片与壁纸应用以及轻量 Flutter 体验等不同实现方式。每个仓库有独立构建说明和依赖。"
    ],
    "related": ["litepix","vistara","imovie","halo-wallpaper","woodenfish","tubesavely"]
  }
,
  "imovie": {
    "audience": ["Android users who want a native player for local and streamed video.", "希望在 Android 上原生播放本地与流媒体视频的用户。"],
    "workflow": [["Open the app","Pick a video","Play with LibVLC","Control playback"],["打开应用","选择视频","通过 LibVLC 播放","控制播放进度"]],
    "engineering": ["Native Kotlin Android app built around bundled LibVLC sources, with its own Gradle build and release signing.", "基于 Kotlin 的原生 Android 应用，集成 LibVLC 源码，独立 Gradle 构建与发布签名。"],
    "related": ["vistara","halo-wallpaper","tubesavely"],
    "gallery": [
      { "src": "/projects/imovie-home.jpg", "caption": "Home recommendations / 首页推荐" },
      { "src": "/projects/imovie-categories.jpg", "caption": "Browse by category / 分类浏览" },
      { "src": "/projects/imovie-detail.jpg", "caption": "Title details and playback / 影片详情与播放" },
      { "src": "/projects/imovie-profile.jpg", "caption": "Library, history and favorites / 缓存、历史与收藏" }
    ]
  },
  "halo-wallpaper": {
    "audience": ["Users browsing high-definition themed wallpapers for their phones.", "喜欢浏览高清主题壁纸、为手机换新装的用户。"],
    "workflow": [["Browse categories","Preview in high definition","Save or set as wallpaper"],["浏览主题分类","高清预览","保存或设为壁纸"]],
    "engineering": ["Flutter and Dart codebase covering still and dynamic wallpaper content with themed categories.", "基于 Flutter 与 Dart，涵盖静态及动态壁纸与主题分类。"],
    "related": ["vistara","imovie","woodenfish"],
    "gallery": [
      { "src": "/projects/halo-wallpaper-icon.png", "caption": "Halo Wallpaper app icon / Halo Wallpaper 应用图标" }
    ]
  }
};
