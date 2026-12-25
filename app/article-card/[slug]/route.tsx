import { ImageResponse } from "next/og";
import { getPost } from "../../_lib/blog";
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost("en", slug) ?? getPost("zh", slug);
  if (!post) return new Response("Not found", { status: 404 });
  return new ImageResponse(<div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between",background:"#171914",color:"#f4f3ee",padding:"70px 80px"}}>
    <div style={{display:"flex",color:"#d5ff65",fontSize:28,letterSpacing:5}}>COSYMENT / ARTICLES</div>
    <div style={{display:"flex",fontSize:post.title.length>80?42:58,fontWeight:700,lineHeight:1.12}}>{post.locale==="en"?post.title:"AI · TECHNOLOGY · INTERNET"}</div>
    <div style={{display:"flex",justifyContent:"space-between",fontSize:24,color:"#d5ff65"}}><span>{post.date}</span><span>cosyment.com</span></div>
  </div>,{width:1200,height:630});
}
