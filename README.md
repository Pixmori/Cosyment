# Cosyment

<p align="center">
  <strong>Build with intent.</strong><br />
  An independent developer's home for useful products, thoughtful software, and ideas worth shipping.
</p>

<p align="center">
  <a href="https://cosyment.com">Website</a> ·
  <a href="https://github.com/Pixmori">GitHub</a> ·
  <a href="https://github.com/Pixmori/Cosyment">Source</a>
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15.5.9-black?logo=next.js" />
  <img alt="React" src="https://img.shields.io/badge/React-19.1.2-149ECA?logo=react" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.8+-3178C6?logo=typescript" />
  <img alt="Deployed on Vercel" src="https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel" />
</p>

**Cosyment** is the personal website and digital home of an independent developer and product builder. It brings together a short introduction, selected work, working principles, and a way to get in touch — with a deliberately minimal visual identity and English/Chinese content.

**Live site:** [https://cosyment.com](https://cosyment.com)

---

## Contents

- [About](#about)
- [Website features](#website-features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Project structure](#project-structure)
- [Customization](#customization)
- [Deployment](#deployment)
- [Domain and SEO](#domain-and-seo)
- [Contributing](#contributing)
- [License](#license)

## About

Cosyment is built around a simple idea: **turn ideas into things that matter.**

The site currently introduces three areas of work:

| Area | Focus |
| --- | --- |
| **Modelify** | AI-powered virtual try-on and product imagery for e-commerce sellers |
| **Mobile products** | Android and Flutter applications, from product thinking to production |
| **Small web tools** | Focused web experiments and lightweight utilities |

The project list and copy are intentionally easy to update as new products and experiments take shape.

## Website features

- **Bilingual content** — switch between English and Simplified Chinese from the navigation.
- **Responsive layout** — designed for desktop, tablet, and mobile screens.
- **Editorial visual style** — restrained typography, warm neutral surfaces, dark contrast, and an acid-green accent.
- **Single-page navigation** — About, Work, Principles, and Contact sections.
- **SEO metadata** — page title, description, keywords, Open Graph and Twitter card metadata.
- **Crawler support** — generated robots.txt and sitemap.xml routes.
- **Lightweight frontend** — built with the Next.js App Router and no UI component framework.

## Tech stack

| Technology | Purpose |
| --- | --- |
| [Next.js](https://nextjs.org/) 15 | React framework and App Router |
| [React](https://react.dev/) 19 | UI rendering and client-side language switch |
| [TypeScript](https://www.typescriptlang.org/) | Static typing |
| CSS | Responsive layout, visual system, and interactions |
| [Vercel](https://vercel.com/) | Hosting and production deployment |

## Getting started

### Requirements

- Node.js 22.x (recommended; matches the Vercel deployment runtime)
- npm

### 1. Clone the repository

~~~bash
git clone https://github.com/Pixmori/Cosyment.git
cd Cosyment
~~~

### 2. Install dependencies

~~~bash
npm install
~~~

### 3. Start the development server

~~~bash
npm run dev
~~~

Open [http://localhost:3000](http://localhost:3000) in your browser. Changes to the source files will be reflected during development.

### 4. Create a production build

~~~bash
npm run build
npm run start
~~~

The production server runs locally at [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Description |
| --- | --- |
| <code>npm run dev</code> | Start the local Next.js development server |
| <code>npm run build</code> | Create an optimized production build |
| <code>npm run start</code> | Serve the production build |
| <code>npm run lint</code> | Run the TypeScript compiler in check-only mode (<code>tsc --noEmit</code>) |

## Project structure

~~~text
Cosyment/
├── app/
│   ├── globals.css     # Global styles, design tokens, and responsive rules
│   ├── layout.tsx      # Root layout and SEO/social metadata
│   ├── page.tsx        # Homepage sections and bilingual content
│   ├── robots.ts       # Generated robots.txt
│   └── sitemap.ts      # Generated XML sitemap
├── public/
│   └── icon.svg        # Site favicon
├── next.config.ts      # Next.js configuration
├── next-env.d.ts       # Next.js TypeScript declarations
├── package.json        # Dependencies and npm scripts
└── tsconfig.json       # TypeScript configuration
~~~

## Customization

Most site content is maintained directly in app/page.tsx.

### Update text and language content

Edit the content object near the top of app/page.tsx:

- en — English content
- zh — Simplified Chinese content

Keep the corresponding arrays aligned when adding or removing navigation items, project entries, or principles.

### Add or update a project

Update the projects list in both language entries. Each project currently contains:

1. Display order
2. Project name
3. Category
4. Short description
5. Project tag
6. Status label

Only publish claims, project links, metrics, and availability details that are accurate and ready to be public.

### Change the visual design

Edit app/globals.css. The main colors and font stacks are defined in the :root custom properties near the beginning of the file.

### Update site metadata

Edit the metadata export in app/layout.tsx to change the title, description, keywords, Open Graph details, or social sharing card.

If the canonical domain changes, update the metadataBase URL and the site URLs in app/robots.ts and app/sitemap.ts as well.

## Deployment

The production site is hosted on Vercel.

### Deploy with Vercel

1. Import Pixmori/Cosyment into [Vercel](https://vercel.com/new).
2. Select **Next.js** as the framework preset.
3. Set the production branch to dev (or change it to the branch you use for releases).
4. Keep the default build settings:
   - Install command: npm install
   - Build command: npm run build
   - Output directory: Next.js default
5. Deploy.

No environment variables are required by the current version of the website.

### Continuous deployment

After Git is connected in Vercel, pushes to the configured production branch can trigger production deployments automatically. Pull requests and other branches can be configured as preview deployments in Vercel.

## Domain and SEO

The canonical website domain is:

- [https://cosyment.com](https://cosyment.com)

The www hostname is intended to redirect to the apex domain:

- [https://www.cosyment.com](https://www.cosyment.com)

For a custom domain, add both hostnames to the Vercel project and configure the DNS records shown in the Vercel domain settings. The current metadata and sitemap use https://cosyment.com as the canonical origin.

## Contributing

This is a personal-brand website, so content and design decisions are curated by the maintainer. Suggestions and bug reports are welcome through [GitHub Issues](https://github.com/Pixmori/Cosyment/issues).

For a proposed change:

1. Create a focused branch.
2. Make the change and run npm run lint and npm run build.
3. Open a pull request with a concise explanation and screenshots for visual changes.

## License

No open-source license has been specified yet. Unless a license is added to this repository, all rights are reserved by the copyright holder. Please ask before reusing the site's source, copy, or visual assets.

---

<p align="center">
  <strong>Independent by choice. Building with intent.</strong><br />
  © Cosyment
</p>

---

## 中文说明

Cosyment 是一个面向独立开发者与产品创造者的个人品牌官网，用于展示个人定位、代表项目、做事理念和联系入口。

### 当前内容

- **关于我：** 介绍产品、设计与工程方向的实践。
- **精选项目：** 展示 Modelify、Android / Flutter 移动应用和 Web 工具。
- **做事理念：** 清晰、打磨、持续交付与迭代。
- **联系入口：** 当前提供 GitHub 主页链接。

### 本地运行

环境建议使用 Node.js 22.x 和 npm：

~~~bash
git clone https://github.com/Pixmori/Cosyment.git
cd Cosyment
npm install
npm run dev
~~~

访问 [http://localhost:3000](http://localhost:3000)。

### 常用命令

- <code>npm run dev</code>：启动本地开发服务。
- <code>npm run lint</code>：执行 TypeScript 类型检查。
- <code>npm run build</code>：构建生产版本。
- <code>npm run start</code>：运行生产构建。

### 修改内容

- 首页文案、项目列表、中英文内容：app/page.tsx
- 页面样式与响应式布局：app/globals.css
- SEO、Open Graph 和社交分享信息：app/layout.tsx
- 搜索引擎抓取规则：app/robots.ts
- Sitemap：app/sitemap.ts

### 部署

项目使用 Vercel 部署。将 GitHub 仓库导入 Vercel，框架选择 Next.js，生产分支设置为 dev，构建命令使用 npm run build。当前版本不需要配置环境变量。

正式域名为 [cosyment.com](https://cosyment.com)，www 子域名规划为重定向至根域名。

### 版权

仓库目前尚未添加开源许可证，因此默认保留所有权利。未经许可，请勿直接复制或再发布项目代码、文案及视觉素材。
