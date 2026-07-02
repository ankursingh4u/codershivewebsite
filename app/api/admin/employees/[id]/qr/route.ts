import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";
import { generateQrPng, getEmployeeProfileUrl } from "@/lib/qr";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  await requireAdminSession();

  const employee = await getPrisma().employeeProfile.findUnique({
    where: { id: params.id },
  });

  if (!employee) {
    return NextResponse.json({ error: "Employee not found" }, { status: 404 });
  }

  const png = await generateQrPng(getEmployeeProfileUrl(employee.slug));

  return new NextResponse(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Content-Disposition": `inline; filename="${employee.slug}-qr.png"`,
      "Cache-Control": "no-store",
    },
  });
}
