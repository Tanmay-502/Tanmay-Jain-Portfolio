import { discoveryText } from "../../data/discovery";

export const dynamic = "force-static";

export function GET() {
  return new Response(discoveryText(false), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
