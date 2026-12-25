import Link from "next/link";
import ArticleExplorer from "./article-explorer";
import ChannelLinks from "./channel-links";
import { topicFor, articleHref } from "../_lib/editorial";
import type { BlogLocale, BlogPost } from "../_lib/blog";
import MarkdownContent from "./markdown-content";

function formatDate(date: string, locale: BlogLocale): string {
  const value = new Date(`${date}T12:00:00Z`);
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
  const summaries = posts.map(({ content, ...summary }) => summary);
  const isZh = locale === "zh";
  return (
    <main className="blog-page">
      <BlogHeader locale={locale}/>
      <div className="blog-shell">
        <section className="blog-index-hero">
          <div className="section-kicker"><span>04</span>{isZh ? "科技与互联网观察" : "AI / TECHNOLOGY / INTERNET"}</div>
          <div className="blog-index-heading">
            <div><h1>{isZh ? <>观察科技，<br/><em>理解变化。</em></> : <>Explore tech.<br/><em>See what’s next.</em></em></>}</h1></div>
            <p>{isZh ? "关注 AI、科技、互联网、数字产品和未来趋势，也记录独立开发的真实经验。" : "Independent perspectives on AI, technology, the internet, digital products and what comes next, alongside practical developer notes."}</p>
          </div>
          <div className="blog-index-bottom"><span>{isZh ? "持续更新" : "INDEPENDENT PERSPECTIVES"}</span><span>{String(posts.length).padStart(2, "0")} {isZh ? "篇文章" : "PUBLISHED ARTICLES"}</span></div>
        </section>

        {featured && (
          <section className="blog-featured-section">
            <div className="section-kicker"><span>01</span>{isZh ? "精选文章" : "FEATURED ARTICLE"}</div>
            <Link className="blog-featured-card" href={`${isZh ? "/zh" : ""}/blog/${featured.slug}`}>
              <div className="blog-featured-copy">
                <PostMeta post={featured} locale={locale}/>
                <h2>{featured.title}</h2>
                <p>{featured.description}</p>
                <span className="blog-read-link">{isZh ? "阅读文章" : "Read article"} <b>↗</b></span>
              </div>
              {featured.cover ? <img className="editorial-featured-cover" src={featured.cover} alt={featured.coverAlt ?? ""}/> : <div className="blog-featured-art" aria-hidden="true"><span>NOTES</span><strong>{isZh ? "思考。\n构建。\n迭代。" : "THINK.\nBUILD.\nREFINE."}</strong><i>© COSYMENT / 2026</i></div>}
            </Link>
          </section>
        )}

        <section className="blog-list-section">
          <div className="section-kicker"><span>02</span>{isZh ? "所有文章" : "ALL ARTICLES"}</div>
          <ArticleExplorer locale={locale} posts={summaries}/>
        </section>
        <section className="blog-bottom-cta"><div><span>{isZh ? "继续探索" : "KEEP EXPLORING"}</span><h2>{isZh ? "从一个好问题开始。" : "Curiosity is a good starting point."}</h2></div><Link href={isZh ? "/zh#work" : "/#work"}>{isZh ? "查看项目" : "Explore projects"} <b>↗</b></Link></section>
      </div>
      <div className="blog-shell"><ChannelLinks locale={locale}/></div>
      <BlogFooter locale={locale}/>
    </main>
  );
}

export function BlogArticle({ locale, post, translated, related }: { locale: BlogLocale; post: BlogPost; translated: boolean; related: BlogPost[] }) {
  const isZh = locale === "zh";
  const blogHref = isZh ? "/zh/blog" : "/blog";
  const homeHref = isZh ? "/zh" : "/";
  const alternateHref = translated ? (isZh ? `/blog/${post.slug}` : `/zh/blog/${post.slug}`) : (isZh ? "/blog" : "/zh/blog");
  const headings = post.content.split(/\r?\n/).map((line,i) => ({ text: line.match(/^#{2,3}\s+(.+)$/)?.[1], line: i+1 })).filter(h => h.text);
  const articleUrl = `https://cosyment.com${isZh ? "/zh" : ""}/blog/${post.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: isZh ? "zh-CN" : "en",
    mainEntityOfPage: articleUrl,
    author: { "@type": "Person", name: "Pixmori", url: "https://cosyment.com/" },
    publisher: { "@type": "Organization", name: "Cosyment", url: "https://cosyment.com/", logo: "https://cosyment.com/icon.svg" },
    image: `https://cosyment.com/article-card/${post.slug}`,
    keywords: post.tags.join(", ")
  };
  return (
    <main className="blog-page article-page">
      <BlogHeader locale={locale} slug={translated ? post.slug : undefined}/>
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
            <div className="article-body">{post.cover && <img className="editorial-cover" src={post.cover} alt={post.coverAlt ?? ""}/>}<MarkdownContent content={post.content}/>{!!post.sources?.length && <section className="article-sources"><h2>{isZh ? "参考来源" : "Sources"}</h2><ul>{post.sources.map(url => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{url}</a></li>)}</ul></section>}</div>
            <aside className="article-sidebar">{headings.length > 1 && <div className="article-sidebar-card editorial-toc"><span>{isZh?"目录":"CONTENTS"}</span>{headings.map(h=><a key={h.line} href={`#section-${h.line}`}>{h.text}</a>)}</div>}
              <div className="article-sidebar-card"><span>{isZh ? "本文信息" : "ARTICLE DETAILS"}</span><b>{post.category}</b><time dateTime={post.date}>{formatDate(post.date, locale)}</time><p>{post.readingTime}</p>{post.updated && <p>{isZh?"更新":"Updated"}: {formatDate(post.updated,locale)}</p>}</div>
              <div className="article-sidebar-card"><span>{isZh ? "主题标签" : "TOPICS"}</span><div className="blog-tags">{post.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
              <Link className="article-back-link" href={blogHref}>← {isZh ? "返回文章列表" : "Back to all notes"}</Link>
            </aside>
          </div>
        </article>
        {!!related.length && <section className="editorial-related"><h2>{isZh?"相关文章":"Related articles"}</h2><div className="editorial-home-grid">{related.map(p=><Link key={p.slug} className="editorial-home-card" href={articleHref(locale,p.slug)}><span className="blog-post-meta">{topicFor(p)[locale]} · {p.date}</span><h3>{p.title}</h3><p>{p.description}</p></Link>)}</div></section>}
        <section className="blog-bottom-cta"><div><span>{isZh ? "保持好奇" : "STAY CURIOUS"}</span><h2>{isZh ? "持续学习，持续构建。" : "Keep learning. Keep building."}</h2></div><Link href={alternateHref}>{translated ? (isZh ? "Read in English" : "阅读中文版") : (isZh ? "English articles" : "中文文章")} <b>↗</b></Link></section>
      </div>
      <BlogFooter locale={locale}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}/>
    </main>
  );
}

