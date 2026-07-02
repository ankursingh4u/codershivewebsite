import AdminShell from "./AdminShell";
import { requireAdminSession } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  await requireAdminSession();

  const db = getPrisma();
  const [applications, newApplications, employees, publicEmployees] = await Promise.all([
    db.internshipApplication.count(),
    db.internshipApplication.count({ where: { status: "NEW" } }),
    db.employeeProfile.count(),
    db.employeeProfile.count({ where: { isPublic: true } }),
  ]);

  return (
    <AdminShell>
      <div className="grid md:grid-cols-4 gap-5">
        {[
          ["Applications", applications],
          ["New", newApplications],
          ["Employees", employees],
          ["Public Profiles", publicEmployees],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-[#374151] bg-[#111827] p-6">
            <p className="text-sm text-[#94A3B8]">{label}</p>
            <p className="mt-3 text-3xl font-bold text-white">{value}</p>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
