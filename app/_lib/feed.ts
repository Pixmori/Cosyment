import { getPosts, type BlogLocale } from "./blog";
import { articleHref, brandTitle, brandDescription, feedHref } from "./editorial";
const xml = (value: string) => value.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;");
export function feed(locale: BlogLocale) {
  const base = "https://cosyment.com";
  const items = getPosts(locale).map(p => {
    const url = base + articleHref(locale,p.slug);
    return `<item><title>${xml(p.title)}</title><link>${xml(url)}</link><guid isPermaLink="true">${xml(url)}</guid><description>${xml(p.description)}</description><pubDate>${new Date(p.date+"T12:00:00Z").toUTCString()}</pubDate></item>`;
  }).join("");
  const content = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${xml(brandTitle[locale])}</title><link>${base}${locale==="zh"?"/zh/blog":"/blog"}</link><description>${xml(brandDescription[locale])}</description><language>${locale==="zh"?"zh-CN":"en"}</language><atom:link href="${base}${feedHref(locale)}" rel="self" type="application/rss+xml"/>${items}</channel></rss>`;
  return new Response(content,{headers:{"Content-Type":"application/rss+xml; charset=utf-8","Cache-Control":"public, max-age=3600"}});
}
