import { feed } from "../../_lib/feed";
export const dynamic = "force-static";
export function GET() { return feed("zh"); }
