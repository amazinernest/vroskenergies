import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { ARTICLES_TAG } from "@/lib/wordpress";

// Call from WordPress (e.g. a "post published" webhook) to refresh News & Insights immediately:
// POST /api/revalidate?secret=YOUR_REVALIDATE_SECRET
export async function POST(req: Request) {
  const secret = new URL(req.url).searchParams.get("secret");
  if (!process.env.REVALIDATE_SECRET || secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  revalidateTag(ARTICLES_TAG);
  return NextResponse.json({ ok: true, revalidated: ARTICLES_TAG, at: new Date().toISOString() });
}
