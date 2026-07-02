import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/prisma";
import { createSignedPdfUrl } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: { slug: string } }
) {
  const employee = await getPrisma().employeeProfile.findUnique({
    where: { slug: params.slug },
  });

  if (!employee || !employee.isPublic) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (employee.workType === "WEBSITE" && employee.workUrl) {
    return NextResponse.redirect(employee.workUrl);
  }

  if (employee.workType === "PDF" && employee.pdfObjectKey) {
    return NextResponse.redirect(await createSignedPdfUrl(employee.pdfObjectKey));
  }

  return NextResponse.json({ error: "Work link unavailable" }, { status: 404 });
}
