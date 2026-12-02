import { ImageResponse } from "next/og";
export const runtime = "edge";
export function GET() {
  return new ImageResponse(
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between",background:"#171914",color:"#f4f3ee",padding:"72px 80px"}}>
      <div style={{display:"flex",fontSize:28,letterSpacing:5,color:"#d5ff65"}}>COSYMENT / PIXMORI</div>
      <div style={{display:"flex",flexDirection:"column",fontSize:74,fontWeight:700,letterSpacing:-3,lineHeight:1.08}}><span>Independent developer.</span><span>Products that matter.</span></div>
      <div style={{display:"flex",justifyContent:"space-between",fontSize:26,color:"#d5ff65"}}><span>ANDROID / FLUTTER / AI / OPEN SOURCE</span><span>cosyment.com</span></div>
    </div>,{width:1200,height:630}
  );
}