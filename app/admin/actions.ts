"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { clearAdminSession, requireAdminSession } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";
import { uploadEmployeePdf } from "@/lib/storage";
import {
  applicationStatusSchema,
  employeeProfileSchema,
} from "@/lib/validations/internships";

function getString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export async function logoutAdmin() {
  clearAdminSession();
  redirect("/admin/login");
}

export async function updateApplicationStatus(formData: FormData) {
  await requireAdminSession();

  const parsed = applicationStatusSchema.safeParse({
    id: getString(formData, "id"),
    status: getString(formData, "status"),
  });

  if (!parsed.success) return;

  await getPrisma().internshipApplication.update({
    where: { id: parsed.data.id },
    data: { status: parsed.data.status },
  });

  revalidatePath("/admin/applications");
  revalidatePath("/admin");
}

export async function saveEmployeeProfile(formData: FormData) {
  await requireAdminSession();

  const parsed = employeeProfileSchema.safeParse({
    id: getString(formData, "id") || undefined,
    name: getString(formData, "name"),
    slug: getString(formData, "slug"),
    role: getString(formData, "role"),
    batchLabel: getString(formData, "batchLabel"),
    photoUrl: getString(formData, "photoUrl"),
    shortBio: getString(formData, "shortBio"),
    skills: getString(formData, "skills"),
    workType: getString(formData, "workType"),
    workUrl: getString(formData, "workUrl"),
    isPublic: formData.get("isPublic") === "on",
  });

  if (!parsed.success) {
    throw new Error("Please check employee profile fields.");
  }

  const data = parsed.data;
  const pdfFile = formData.get("pdfFile");
  const pdfObjectKey =
    data.workType === "PDF" && pdfFile instanceof File && pdfFile.size > 0
      ? await uploadEmployeePdf(pdfFile, data.slug)
      : undefined;

  const employeeData = {
    name: data.name,
    slug: data.slug,
    role: data.role,
    batchLabel: data.batchLabel,
    photoUrl: data.photoUrl || null,
    shortBio: data.shortBio,
    skills: data.skills
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean),
    workType: data.workType,
    workUrl: data.workType === "WEBSITE" ? data.workUrl || null : null,
    pdfObjectKey,
    isPublic: data.isPublic,
  };

  if (data.id) {
    await getPrisma().employeeProfile.update({
      where: { id: data.id },
      data: {
        ...employeeData,
        pdfObjectKey: pdfObjectKey || undefined,
      },
    });
  } else {
    await getPrisma().employeeProfile.create({
      data: employeeData,
    });
  }

  revalidatePath("/admin/employees");
  revalidatePath("/internships");
  revalidatePath(`/internships/work/${data.slug}`);
}

export async function deleteEmployeeProfile(formData: FormData) {
  await requireAdminSession();

  const id = getString(formData, "id");
  if (!id) return;

  await getPrisma().employeeProfile.delete({ where: { id } });
  revalidatePath("/admin/employees");
  revalidatePath("/internships");
  revalidatePath("/admin");
}
