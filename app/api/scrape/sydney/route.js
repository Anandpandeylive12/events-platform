export const runtime = "nodejs";

import { scrapeSydney } from "@/lib/scrapers/sydney";

export async function GET() {
  const count = await scrapeSydney();
  return Response.json({ scraped: count });
}
