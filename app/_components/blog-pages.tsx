import Link from "next/link";
import type { BlogLocale, BlogPost } from "../_lib/blog";
import MarkdownContent from "./markdown-content";

function formatDate(date: string, locale: BlogLocale): string {
  const value = new Date(`${date}T12:00:00:00Z`);
  return new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : "en-US", {
    year: "numeric",
    month: locale === "zh" ? "long" : "short",
    day: "numeric",
    timeZone: "UTC"
  }).format(value);
}

function BlogHeader({ locale, slug }: { locale: BlogLocale; slug?: string }) {
  const homeHref = locale === "zh" ? "/zh" : "/";
  const blogHref = locale === "zh" ? "/zh/blog" : "/blog";
  const languageHref = locale === "zh"
    ? (slug ? `/blog/${slug}` : "/blog")
    : (slug ? `/zh/blog/${slug}` : "/zh/blog");
  return (
    <header className="topbar blog-topbar">
      <Link className="brand" href={homeHref}><span className="brand-mark">C</span><span>COSYMENT<span className="brand-dot">.</span></span></Link>
      <nav className="blog-nav">
        <Link href={homeHref}>{locale === "zh" ? "首页" : "Home"}</Link>
        <Link href={blogHref}>{locale === "zh" ? "博客" : "Writing"}</Link>
        <Link href={languageHref}>{locale === "zh" ? "EN" : "中文"}</Link>
      </nav>
    </header>
  );
}

function BlogFooter({ locale }: { locale: BlogLocale }) {
  return (
    <footer className="footer blog-footer">
      <Link className="brand" href={locale === "zh" ? "/zh" : "/"}><span className="brand-mark">C</span><span>COSYMENT<span className="brand-dot">.</span></span></Link>
      <span>{locale === "zh" ? "保持独立，认真创造。" : "Independent by choice. Building with intent."}</span>
      <span>© 2026 COSYMENT</span>
    </footer>
  );
}

function PostMeta({ post, locale }: { post: BlogPost; locale: BlogLocale }) {
  return <div className="blog-post-meta"><span>{post.category}</span><i/><time dateTime={post.date}>{formatDate(post.date, locale)}</time><i/><span>{post.readingTime}</span></div>;
}

export function BlogIndex({ locale, posts }: { locale: BlogLocale; posts: BlogPost[] }) {
  const featured = posts.find((post) => post.featured) ?? posts[0];
  const remaining = posts.filter((post) => post.slug !== featured?.slug);
  const isZh = locale === "zh";
  return (
    <main className="blog-page">
      <BlogHeader locale={locale}/>
      <div className="blog-shell">
        <section className="blog-index-hero">
          <div className="section-kicker"><span>04</span>{isZh ? "文章与工程笔记" : "WRITING & ENGINEERING NOTES"}</div>
          <div className="blog-index-heading">
            <div><h1>{isZh ? <>记录思考，<br/><em>分享实践。</em></> : <>Notes from<br/><em>the build.</em></>}</h1></div>
            <p>{isZh ? "关于 Android、Flutter、产品工程与独立开发的实践记录。分享具体问题、技术取舍和可复用的经验。" : "Practical notes on Android, Flutter, product engineering, and independent building. Clear explanations, technical trade-offs, and lessons worth sharing."}</p>
          </div>
          <div className="blog-index-bottom"><span>{isZh ? "持续更新" : "OCCASIONAL NOTES"}</span><span>{String(posts.length).padStart(2, "0")} {isZh ? "篇文章" : "PUBLISHED ARTICLES"}</span></div>
        </section>

        {featured && (
          <section className="blog-featured-section">
            <div className="section-kicker"><span>01</span>{isZh ? "精选文章" : "FEATURED NOTE"}</div>
            <Link className="blog-featured-card" href={`${isZh ? "/zh" : ""}/blog/${featured.slug}`}>
              <div className="blog-featured-copy">
                <PostMeta post={featured} locale={locale}/>
                <h2>{featured.title}</h2>
                <p>{featured.description}</p>
                <span className="blog-read-link">{isZh ? "阅读文章" : "Read article"} <b>↗</b></span>
              </div>
              <div className="blog-featured-art" aria-hidden="true"><span>NOTES</span><strong>{isZh ? "思考。\n构建。\n迭代。" : "THINK.\nBUILD.\nREFINE."}</strong><i>© COSYMENT / 2026</i></div>
            </Link>
          </section>
        )}

        <section className="blog-list-section">
          <div className="section-kicker"><span>02</span>{isZh ? "所有文章" : "ALL NOTES"}</div>
          {remaining.length ? <div className="blog-list">{remaining.map((post, index) => (
            <Link className="blog-list-card" href={`${isZh ? "/zh" : ""}/blog/${post.slug}`} key={post.slug}>
              <span className="blog-list-number">0{index + 1}</span>
              <div><PostMeta post={post} locale={locale}/><h2>{post.title}</h2><p>{post.description}</p><div className="blog-tags">{post.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
              <span className="blog-list-arrow">↗</span>
            </Link>
          ))}</div> : <p className="blog-empty">{isZh ? "更多文章正在整理中，敬请期待。" : "More notes are in progress. Check back soon."}</p>}
        </section>
        <section className="blog-bottom-cta"><div><span>{isZh ? "继续探索" : "KEEP EXPLORING"}</span><h2>{isZh ? "从一个好问题开始。" : "Curiosity is a good starting point."}</h2></div><Link href={isZh ? "/zh#work" : "/#work"}>{isZh ? "查看项目" : "Explore projects"} <b>↗</b></Link></section>
      </div>
      <BlogFooter locale={locale}/>
    </main>
  );
}

export function BlogArticle({ locale, post }: { locale: BlogLocale; post: BlogPost }) {
  const isZh = locale === "zh";
  const blogHref = isZh ? "/zh/blog" : "/blog";
  const homeHref = isZh ? "/zh" : "/";
  const alternateHref = isZh ? `/blog/${post.slug}` : `/zh/blog/${post.slug}`;
  const articleUrl = `https://cosyment.com${isZh ? "/zh" : ""}/blog/${post.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: isZh ? "zh-CN" : "en",
    mainEntityOfPage: articleUrl,
    author: { "@type": "Person", name: "Pixmori", url: "https://cosyment.com/" },
    publisher: { "@type": "Organization", name: "Cosyment", url: "https://cosyment.com/" },
    keywords: post.tags.join(", ")
  };
  return (
    <main className="blog-page article-page">
      <BlogHeader locale={locale} slug={post.slug}/>
      <div className="blog-shell">
        <div className="blog-breadcrumb"><Link href={homeHref}>{isZh ? "首页" : "Home"}</Link><span>/</span><Link href={blogHref}>{isZh ? "博客" : "Writing"}</Link><span>/</span><span>{post.category}</span></div>
        <article>
          <header className="article-hero">
            <PostMeta post={post} locale={locale}/>
            <h1>{post.title}</h1>
            <p>{post.description}</p>
            <div className="blog-tags">{post.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <div className="article-author"><span className="brand-mark">C</span><div><b>Pixmori</b><span>{isZh ? "独立开发者 · Cosyment" : "Independent Developer · Cosyment"}</span></div><span className="article-reading">{post.readingTime}</span></div>
          </header>
          <div className="article-content-layout">
            <div className="article-body"><MarkdownContent content={post.content}/></div>
            <aside className="article-sidebar">
              <div className="article-sidebar-card"><span>{isZh ? "本文信息" : "ARTICLE DETAILS"}</span><b>{post.category}</b><time dateTime={post.date}>{formatDate(post.date, locale)}</time><p>{post.readingTime}</p></div>
              <div className="article-sidebar-card"><span>{isZh ? "主题标签" : "TOPICS"}</span><div className="blog-tags">{post.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
              <Link className="article-back-link" href={blogHref}>← {isZh ? "返回文章列表" : "Back to all notes"}</Link>
            </aside>
          </div>
        </article>
        <section className="blog-bottom-cta"><div><span>{isZh ? "保持好奇" : "STAY CURIOUS"}</span><h2>{isZh ? "持续学习，持续构建。" : "Keep learning. Keep building."}</h2></div><Link href={alternateHref}>{isZh ? "Read in English" : "阅读中文版"} <b>↗</b></Link></section>
      </div>
      <BlogFooter locale={locale}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}/>
    </main>
  );
}
