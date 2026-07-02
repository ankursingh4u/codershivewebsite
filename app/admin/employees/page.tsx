import Link from "next/link";
import AdminShell from "../AdminShell";
import { deleteEmployeeProfile, saveEmployeeProfile } from "../actions";
import { requireAdminSession } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";
import { getEmployeeProfileUrl } from "@/lib/qr";

export const dynamic = "force-dynamic";

export default async function AdminEmployeesPage() {
  await requireAdminSession();

  const employees = await getPrisma().employeeProfile.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <AdminShell>
      <div className="grid xl:grid-cols-[420px_1fr] gap-6">
        <form action={saveEmployeeProfile} className="rounded-xl border border-[#374151] bg-[#111827] p-5 space-y-4">
          <h2 className="text-xl font-semibold text-white">Add employee work profile</h2>
          <input name="name" className="w-full rounded-lg border border-[#374151] bg-[#1F2937] px-3 py-2 text-white" placeholder="Name" required />
          <input name="slug" className="w-full rounded-lg border border-[#374151] bg-[#1F2937] px-3 py-2 text-white" placeholder="slug-like-this" required />
          <input name="role" className="w-full rounded-lg border border-[#374151] bg-[#1F2937] px-3 py-2 text-white" placeholder="Role" required />
          <input name="batchLabel" className="w-full rounded-lg border border-[#374151] bg-[#1F2937] px-3 py-2 text-white" placeholder="Batch / date label" required />
          <input name="photoUrl" className="w-full rounded-lg border border-[#374151] bg-[#1F2937] px-3 py-2 text-white" placeholder="Photo URL (optional)" />
          <textarea name="shortBio" className="min-h-28 w-full rounded-lg border border-[#374151] bg-[#1F2937] px-3 py-2 text-white" placeholder="Short bio" required />
          <input name="skills" className="w-full rounded-lg border border-[#374151] bg-[#1F2937] px-3 py-2 text-white" placeholder="React, SEO, Excel" required />
          <select name="workType" className="w-full rounded-lg border border-[#374151] bg-[#1F2937] px-3 py-2 text-white" defaultValue="WEBSITE">
            <option value="WEBSITE">Website link</option>
            <option value="PDF">PDF upload</option>
          </select>
          <input name="workUrl" className="w-full rounded-lg border border-[#374151] bg-[#1F2937] px-3 py-2 text-white" placeholder="https:// work URL" />
          <input name="pdfFile" type="file" accept="application/pdf" className="w-full rounded-lg border border-[#374151] bg-[#1F2937] px-3 py-2 text-[#94A3B8]" />
          <label className="flex items-center gap-2 text-sm text-[#CBD5E1]">
            <input name="isPublic" type="checkbox" defaultChecked />
            Public profile
          </label>
          <button className="w-full rounded-lg bg-[#7C3AED] px-4 py-3 font-semibold text-white">
            Save Employee
          </button>
        </form>

        <div className="space-y-4">
          {employees.map((employee) => (
            <div key={employee.id} className="rounded-xl border border-[#374151] bg-[#111827] p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-white">{employee.name}</h2>
                  <p className="mt-1 text-sm text-[#94A3B8]">
                    {employee.role} · {employee.batchLabel}
                  </p>
                  <p className="mt-3 text-sm text-[#CBD5E1]">{employee.shortBio}</p>
                  <p className="mt-3 text-xs text-[#94A3B8]">{getEmployeeProfileUrl(employee.slug)}</p>
                </div>
                <div className="flex flex-col items-start gap-3 sm:flex-row lg:flex-col lg:items-end">
                  <div className="rounded-lg bg-white p-2">
                    <img
                      src={`/api/admin/employees/${employee.id}/qr`}
                      alt={`${employee.name} profile QR code`}
                      className="h-32 w-32"
                    />
                  </div>
                  <div className="flex flex-wrap justify-start gap-2 lg:justify-end">
                    <Link
                      className="rounded-lg bg-[#1F2937] px-3 py-2 text-sm text-white"
                      href={`/internships/work/${employee.slug}`}
                      target="_blank"
                    >
                      View
                    </Link>
                    <a
                      className="rounded-lg bg-[#1F2937] px-3 py-2 text-sm text-white"
                      href={`/api/admin/employees/${employee.id}/qr`}
                      download={`${employee.slug}-qr.png`}
                    >
                      Download QR
                    </a>
                    <form action={deleteEmployeeProfile}>
                      <input type="hidden" name="id" value={employee.id} />
                      <button className="rounded-lg border border-red-500/40 px-3 py-2 text-sm text-red-300">
                        Delete
                      </button>
                    </form>
                  </div>
                </div>
              </div>
              <details className="mt-5 rounded-lg border border-[#374151] bg-[#0F172A] p-4">
                <summary className="cursor-pointer text-sm font-semibold text-[#F472B6]">
                  Edit profile
                </summary>
                <form action={saveEmployeeProfile} className="mt-4 grid md:grid-cols-2 gap-3">
                  <input type="hidden" name="id" value={employee.id} />
                  <input name="name" defaultValue={employee.name} className="rounded-lg border border-[#374151] bg-[#1F2937] px-3 py-2 text-white" required />
                  <input name="slug" defaultValue={employee.slug} className="rounded-lg border border-[#374151] bg-[#1F2937] px-3 py-2 text-white" required />
                  <input name="role" defaultValue={employee.role} className="rounded-lg border border-[#374151] bg-[#1F2937] px-3 py-2 text-white" required />
                  <input name="batchLabel" defaultValue={employee.batchLabel} className="rounded-lg border border-[#374151] bg-[#1F2937] px-3 py-2 text-white" required />
                  <input name="photoUrl" defaultValue={employee.photoUrl || ""} className="rounded-lg border border-[#374151] bg-[#1F2937] px-3 py-2 text-white" placeholder="Photo URL" />
                  <input name="skills" defaultValue={employee.skills.join(", ")} className="rounded-lg border border-[#374151] bg-[#1F2937] px-3 py-2 text-white" required />
                  <textarea name="shortBio" defaultValue={employee.shortBio} className="md:col-span-2 min-h-24 rounded-lg border border-[#374151] bg-[#1F2937] px-3 py-2 text-white" required />
                  <select name="workType" defaultValue={employee.workType} className="rounded-lg border border-[#374151] bg-[#1F2937] px-3 py-2 text-white">
                    <option value="WEBSITE">Website link</option>
                    <option value="PDF">PDF upload</option>
                  </select>
                  <input name="workUrl" defaultValue={employee.workUrl || ""} className="rounded-lg border border-[#374151] bg-[#1F2937] px-3 py-2 text-white" placeholder="https:// work URL" />
                  <input name="pdfFile" type="file" accept="application/pdf" className="rounded-lg border border-[#374151] bg-[#1F2937] px-3 py-2 text-[#94A3B8]" />
                  <label className="flex items-center gap-2 text-sm text-[#CBD5E1]">
                    <input name="isPublic" type="checkbox" defaultChecked={employee.isPublic} />
                    Public profile
                  </label>
                  <button className="md:col-span-2 rounded-lg bg-[#7C3AED] px-4 py-2 text-sm font-semibold text-white">
                    Save Changes
                  </button>
                </form>
              </details>
            </div>
          ))}
          {employees.length === 0 && (
            <div className="rounded-xl border border-[#374151] bg-[#111827] p-8 text-[#94A3B8]">
              No employee profiles yet.
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
