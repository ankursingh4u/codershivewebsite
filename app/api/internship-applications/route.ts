import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/prisma";
import { getRoleTitle } from "@/lib/internship-roles";
import { getSiteUrl } from "@/lib/qr";
import { uploadApplicationResume } from "@/lib/storage";
import { internshipApplicationSchema } from "@/lib/validations/internships";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const payload = Object.fromEntries(formData.entries());
    const parsed = internshipApplicationSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check the form fields and try again." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const resumeFile = formData.get("resumeFile");
    const uploadedResumeKey =
      resumeFile instanceof File && resumeFile.size > 0
        ? await uploadApplicationResume(resumeFile, data.email)
        : null;
    const resumeUrl = uploadedResumeKey
      ? `${getSiteUrl()}/api/admin/application-resumes?key=${encodeURIComponent(uploadedResumeKey)}`
      : data.resumeUrl || null;

    await getPrisma().internshipApplication.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        college: data.college,
        roleInterest: data.roleInterest,
        skills: data.skills,
        portfolioUrl: data.portfolioUrl || null,
        githubUrl: data.githubUrl || null,
        resumeUrl,
        message: data.message || null,
        roleSpecificData: {
          roleTitle: getRoleTitle(data.roleInterest),
          answer: data.roleAnswer || "",
        },
      },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Internship application error:", error);
    return NextResponse.json(
      { error: "Applications are temporarily unavailable. Please try again later." },
      { status: 500 }
    );
  }
}
