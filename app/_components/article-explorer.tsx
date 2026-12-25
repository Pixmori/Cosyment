"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { topics, topicFor, articleHref, type Summary, type Locale } from "../_lib/editorial";
export default function ArticleExplorer({ locale, posts }: { locale: Locale; posts: Summary[] }) {
  const zh = locale === "zh";
  const [topic, setTopic] = useState("all");
  const [query, setQuery] = useState("");
  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("topic");
    if (topics.some(t => t.id === value)) setTopic(value!);
  }, []);
  const visible = posts.filter(p => (topic === "all" || topicFor(p).id === topic) && [p.title, p.description, p.category, ...p.tags].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  return <>
    <div className="editorial-filter"><label>{zh ? "搜索文章" : "Search articles"}<input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder={zh ? "搜索标题、关键词…" : "Search titles, keywords…"} /></label>
      <div className="topic-links"><button type="button" aria-pressed={topic === "all"} onClick={() => setTopic("all")}>{zh ? "全部" : "All"}</button>{topics.map(t => <button type="button" key={t.id} aria-pressed={topic === t.id} onClick={() => setTopic(t.id)}>{t[locale]}</button>)}</div>
    </div>
    <p className="editorial-count" aria-live="polite">{visible.length} {zh ? "篇文章" : "articles"}</p>
    {visible.length ? <div className="blog-list">{visible.map(p => <Link key={p.slug} className="blog-list-card editorial-list-card" href={articleHref(locale,p.slug)}>
      <div>{p.cover && <img className="editorial-cover" src={p.cover} alt={p.coverAlt ?? ""} loading="lazy" />}<div className="blog-post-meta"><span>{topicFor(p)[locale]}</span><i/><time dateTime={p.date}>{p.date}</time><i/><span>{p.readingTime}</span></div><h2>{p.title}</h2><p>{p.description}</p><div className="blog-tags">{p.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div><span className="blog-list-arrow">↗</span></Link>)}</div> : <p className="blog-empty">{zh ? "暂无匹配文章，试试其他主题或关键词。" : "No matching articles. Try another topic or search."}</p>}
  </>;
}
