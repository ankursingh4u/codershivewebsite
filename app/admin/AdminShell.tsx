import Link from "next/link";
import { logoutAdmin } from "./actions";

export default function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-[#0A1628] pt-28 px-4 sm:px-6 lg:px-8 pb-16">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#F472B6]">
              CodersHive Admin
            </p>
            <h1 className="mt-2 text-3xl font-bold text-white">Internships Dashboard</h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link className="rounded-lg bg-[#1F2937] px-4 py-2 text-sm text-white" href="/admin">
              Overview
            </Link>
            <Link className="rounded-lg bg-[#1F2937] px-4 py-2 text-sm text-white" href="/admin/applications">
              Applications
            </Link>
            <Link className="rounded-lg bg-[#1F2937] px-4 py-2 text-sm text-white" href="/admin/employees">
              Employees
            </Link>
            <form action={logoutAdmin}>
              <button className="rounded-lg border border-[#374151] px-4 py-2 text-sm text-[#94A3B8]">
                Logout
              </button>
            </form>
          </div>
        </div>
        {children}
      </div>
    </main>
  );
}
