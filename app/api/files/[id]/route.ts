import { NextRequest, NextResponse } from "next/server";
import { readSignedStoredPdf } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const token = request.nextUrl.searchParams.get("token");
  if (!token) {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }

  try {
    const file = await readSignedStoredPdf(params.id, token);
    if (!file || file.contentType !== "application/pdf") {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    return new NextResponse(file.data, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${file.filename.replace(/"/g, "")}"`,
        "Cache-Control": "private, max-age=0, no-store",
      },
    });
  } catch {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }
}
