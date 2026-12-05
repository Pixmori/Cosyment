import Link from "next/link";
import type { Locale, Project } from "../_lib/projects";

export default function ProjectDetail({ project, locale }: { project: Project; locale: Locale }) {
  const isZh = locale === "zh";
  const text = {
    back: isZh ? "返回首页" : "Back to home",
    label: isZh ? "项目介绍" : "PROJECT OVERVIEW",
    overview: isZh ? "项目概览" : "Overview",
    highlights: isZh ? "核心方向" : "What it focuses on",
    stack: isZh ? "技术与领域" : "Stack & focus",
    links: isZh ? "项目链接" : "Project links",
    more: isZh ? "探索更多项目" : "Explore more projects",
    home: isZh ? "返回 Cosyment" : "Back to Cosyment",
    contact: isZh ? "查看 GitHub" : "View on GitHub"
  };
  const homeHref = isZh ? "/zh" : "/";
  const projectHref = (slug: string) => isZh ? `/zh/projects/${slug}` : `/projects/${slug}`;
  return (
    <main className="detail-page">
      <header className="topbar detail-topbar">
        <Link className="brand" href={homeHref}><span className="brand-mark">C</span><span>COSYMENT<span className="brand-dot">.</span></span></Link>
        <nav className="detail-nav">
          <Link href={homeHref}>{text.home}</Link>
          <Link href={isZh ? `/projects/${project.slug}` : `/zh/projects/${project.slug}`}>{isZh ? "EN" : "中文"}</Link>
        </nav>
      </header>
      <div className="detail-shell">
        <div className="detail-breadcrumb"><Link href={homeHref}>{text.back}</Link><span>/</span><span>{project.title}</span></div>
        <section className="detail-hero">
          <div className="detail-kicker">{project.category[locale]}</div>
          <div className="detail-status"><i />{project.status[locale]}</div>
          <h1>{project.title}<span>.</span></h1>
          <p>{project.summary[locale]}</p>
          <div className="detail-hero-actions">
            {project.links.map((link) => <a className="detail-primary" href={link.href} target="_blank" rel="noreferrer" key={link.href}>{link.label[locale]}<span>↗</span></a>)}
            <Link className="detail-secondary" href={homeHref}>{text.home}</Link>
          </div>
        </section>
        <section className="detail-grid">
          <article className="detail-main">
            <div className="section-kicker"><span>01</span>{text.label}</div>
            <h2>{text.overview}</h2>
            <p className="detail-overview">{project.overview[locale]}</p>
            <div className="detail-subsection">
              <div className="section-kicker"><span>02</span>{text.highlights}</div>
              <ul>{project.highlights[locale].map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </article>
          <aside className="detail-aside">
            <div className="detail-panel">
              <div className="section-kicker"><span>03</span>{text.stack}</div>
              <div className="detail-tags">{project.stack[locale].map((item) => <span key={item}>{item}</span>)}</div>
            </div>
            <div className="detail-panel">
              <div className="section-kicker"><span>04</span>{text.links}</div>
              <div className="detail-repo-links">{project.links.map((link) => <a href={link.href} target="_blank" rel="noreferrer" key={link.href}>{link.label[locale]}<span>↗</span></a>)}</div>
            </div>
          </aside>
        </section>
        <section className="detail-bottom">
          <div><span>{text.more}</span><h2>{isZh ? "持续构建，持续打磨。" : "Build with intent."}</h2></div>
          <Link href={homeHref}>{text.back}<span>↗</span></Link>
        </section>
      </div>
      <footer className="footer detail-footer"><Link className="brand" href={homeHref}><span className="brand-mark">C</span><span>COSYMENT<span className="brand-dot">.</span></span></Link><span>{isZh ? "保持独立，认真创造。" : "Independent by choice. Building with intent."}</span><span>© 2026 COSYMENT</span></footer>
    </main>
  );
}
