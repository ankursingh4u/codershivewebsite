import { NextRequest, NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import { createSignedPdfUrl } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  await requireAdminSession();

  const key = request.nextUrl.searchParams.get("key");
  if (!key || !key.startsWith("application-resumes/")) {
    return NextResponse.json({ error: "Resume not found" }, { status: 404 });
  }

  return NextResponse.redirect(await createSignedPdfUrl(key));
}
