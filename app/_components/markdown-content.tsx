import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
export default function MarkdownContent({ content }: { content: string }) {
  return <div className="markdown-body"><Markdown remarkPlugins={[remarkGfm]} components={{
    h1: ({ node, children }) => <h2 id={`section-${node?.position?.start.line}`}>{children}</h2>,
    h2: ({ node, children }) => <h2 id={`section-${node?.position?.start.line}`}>{children}</h2>,
    h3: ({ node, children }) => <h3 id={`section-${node?.position?.start.line}`}>{children}</h3>,
    a: ({ href, children }) => <a href={href} {...(href?.startsWith("https://") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a>,
    img: ({ src, alt }) => typeof src === "string" && /^(https:\/\/|\/(?!\/))/.test(src) ? <img src={src} alt={alt ?? ""} loading="lazy" decoding="async"/> : null,
    table: ({ children }) => <div className="md-table-wrap"><table className="md-table">{children}</table></div>,
    pre: ({ children }) => <figure className="md-code-block"><pre>{children}</pre></figure>
  }}>{content}</Markdown></div>;
}
