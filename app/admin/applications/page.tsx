import AdminShell from "../AdminShell";
import { updateApplicationStatus } from "../actions";
import { requireAdminSession } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";
import { getRoleTitle } from "@/lib/internship-roles";

export const dynamic = "force-dynamic";

const statuses = ["NEW", "REVIEWING", "SHORTLISTED", "REJECTED", "HIRED"];

export default async function AdminApplicationsPage() {
  await requireAdminSession();

  const applications = await getPrisma().internshipApplication.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <AdminShell>
      <div className="space-y-4">
        {applications.map((application) => (
          <div key={application.id} className="rounded-xl border border-[#374151] bg-[#111827] p-5">
            <div className="grid lg:grid-cols-[1fr_auto] gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-xl font-semibold text-white">{application.name}</h2>
                  <span className="rounded-full bg-[#7C3AED]/20 px-3 py-1 text-xs text-[#F472B6]">
                    {application.status}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#94A3B8]">
                  {getRoleTitle(application.roleInterest)} · {application.college}
                </p>
                <p className="mt-2 text-sm text-[#CBD5E1]">
                  {application.email} · {application.phone}
                </p>
                <p className="mt-3 text-sm text-[#CBD5E1]">{application.skills}</p>
                {application.message && (
                  <p className="mt-3 text-sm leading-6 text-[#94A3B8]">{application.message}</p>
                )}
                <div className="mt-3 flex flex-wrap gap-3 text-sm">
                  {application.portfolioUrl && (
                    <a className="text-[#F472B6]" href={application.portfolioUrl} target="_blank" rel="noreferrer">
                      Portfolio
                    </a>
                  )}
                  {application.githubUrl && (
                    <a className="text-[#F472B6]" href={application.githubUrl} target="_blank" rel="noreferrer">
                      GitHub
                    </a>
                  )}
                  {application.resumeUrl && (
                    <a className="text-[#F472B6]" href={application.resumeUrl} target="_blank" rel="noreferrer">
                      Resume
                    </a>
                  )}
                </div>
              </div>
              <form action={updateApplicationStatus} className="flex items-start gap-2">
                <input type="hidden" name="id" value={application.id} />
                <select
                  name="status"
                  defaultValue={application.status}
                  className="rounded-lg border border-[#374151] bg-[#1F2937] px-3 py-2 text-sm text-white"
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
                <button className="rounded-lg bg-[#7C3AED] px-4 py-2 text-sm font-semibold text-white">
                  Save
                </button>
              </form>
            </div>
          </div>
        ))}
        {applications.length === 0 && (
          <div className="rounded-xl border border-[#374151] bg-[#111827] p-8 text-[#94A3B8]">
            No applications yet.
          </div>
        )}
      </div>
    </AdminShell>
  );
}
