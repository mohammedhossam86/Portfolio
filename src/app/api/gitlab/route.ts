import { NextResponse } from "next/server";
import { fetchGitLabMergeRequests } from "@/lib/gitlab";

export async function GET() {
  try {
    const mrs = await fetchGitLabMergeRequests();
    return NextResponse.json(mrs, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch {
    return NextResponse.json([], { status: 500 });
  }
}
