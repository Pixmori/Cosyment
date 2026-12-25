import { channels, feedHref, type Locale } from "../_lib/editorial";
export default function ChannelLinks({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  return <div className="editorial-channels">
    <h3>{zh ? "关注 Cosyment" : "Follow Cosyment"}</h3>
    <div className="channel-groups">{["zh", "en"].map(group => <div key={group}>
      <p>{group === "zh" ? (zh ? "中文平台" : "Chinese platforms") : (zh ? "英文平台" : "English platforms")}</p>
      <div className="channel-links">{channels.filter(c => c.group === group).map(c => "href" in c ? <a key={c.name} href={c.href} target="_blank" rel="noopener noreferrer">{c.name} ↗</a> : <span key={c.name}>{c.name} · {c.handle}</span>)}</div>
    </div>)}</div>
    <a className="primary-link" href={feedHref(locale)}>{zh ? "订阅 RSS" : "Subscribe via RSS"} ↗</a>
  </div>;
}
