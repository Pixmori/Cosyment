import Link from "next/link";
import { portfolioStories, getProject, type Locale, type Project } from "../_lib/projects";

export default function ProjectDetail({ project, locale }: { project: Project; locale: Locale }) {
  const isZh = locale === "zh";
  const story = portfolioStories[project.slug];
  const langIndex = isZh ? 1 : 0;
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
        {story?.gallery?.length ? <section className="portfolio-gallery"><div className="section-kicker"><span>PREVIEW</span>{isZh ? "真实项目展示" : "Project in pictures"}</div><h2>{isZh ? "产品预览" : "A closer look."}</h2><div className={"portfolio-gallery-grid"+(project.slug==="modelify-studio"?" gallery-cases":"")}>{story.gallery.map(image=><figure key={image.src}><a href={image.src} target="_blank" rel="noreferrer"><img src={image.src} alt={image.caption.split(" / ")[langIndex]} loading="lazy" decoding="async"/></a><figcaption>{image.caption.split(" / ")[langIndex]}</figcaption></figure>)}</div></section> : null}
        <section className="detail-grid">
          <article className="detail-main">
            <div className="section-kicker"><span>01</span>{text.label}</div>
            <h2>{text.overview}</h2>
            <p className="detail-overview">{project.overview[locale]}</p>{story && <div className="portfolio-audience"><h3>{isZh?"适用人群与场景":"Who it is for"}</h3><p>{story.audience[langIndex]}</p></div>}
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
        {story && <><section className="portfolio-workflow"><div className="section-kicker"><span>05</span>{isZh?"使用流程":"WORKFLOW"}</div><h2>{isZh?"从需求到结果":"From input to outcome."}</h2><ol>{story.workflow[langIndex].map((step,i)=><li key={step}><span>{String(i+1).padStart(2,"0")}</span><h3>{step}</h3></li>)}</ol></section><section className="portfolio-engineering"><div className="section-kicker"><span>06</span>{isZh?"工程实践":"ENGINEERING"}</div><h2>{isZh?"技术实现":"How it is built."}</h2><p>{story.engineering[langIndex]}</p></section><section className="portfolio-related"><div className="section-kicker"><span>07</span>{isZh?"相关项目":"RELATED PROJECTS"}</div><div>{story.related.map(slug=>{const related=getProject(slug);return related?<Link key={slug} href={projectHref(slug)}><h3>{related.title}</h3><p>{related.summary[locale]}</p><span>{isZh?"查看详情":"Explore project"} <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span></Link>:null})}</div></section></>}
        <section className="detail-bottom">
          <div><span>{text.more}</span><h2>{isZh ? "持续构建，持续打磨。" : "Build with intent."}</h2></div>
          <Link href={homeHref}>{text.back}<span>↗</span></Link>
        </section>
      </div>
      <footer className="footer detail-footer"><Link className="brand" href={homeHref}><span className="brand-mark">C</span><span>COSYMENT<span className="brand-dot">.</span></span></Link><span>{isZh ? "保持独立，认真创造。" : "Independent by choice. Building with intent."}</span><span>© 2026 COSYMENT</span></footer>
    </main>
  );
}
