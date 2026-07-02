import Link from "next/link";
import Card from "@/components/ui/Card";
import { getPrisma, isDatabaseConfigured } from "@/lib/prisma";
import { internshipRoles } from "@/lib/internship-roles";
import InternshipApplicationForm from "./InternshipApplicationForm";

export const metadata = {
  title: "Internships | CodersHive",
  description:
    "Apply for CodersHive internships and explore alumni work from software, marketing, HR, and back-office teams.",
};

export const dynamic = "force-dynamic";

async function getPublicProfiles() {
  if (!isDatabaseConfigured()) return [];

  try {
    return await getPrisma().employeeProfile.findMany({
      where: { isPublic: true },
      orderBy: { createdAt: "desc" },
      take: 6,
    });
  } catch (error) {
    console.error("Public employee profile fetch failed:", error);
    return [];
  }
}

function RoleIcon({ icon }: { icon: string }) {
  const label = icon === "code" ? "</>" : icon === "trend" ? "↗" : icon === "users" ? "HR" : "₹";
  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#7C3AED]/15 text-sm font-bold text-[#F472B6]">
      {label}
    </div>
  );
}

export default async function InternshipsPage() {
  const profiles = await getPublicProfiles();

  return (
    <main className="min-h-screen bg-[#0A1628] pt-28">
      <section className="px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.05fr_0.95fr] gap-10 items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#F472B6]">
              CodersHive Internships
            </p>
            <h1 className="mt-4 text-4xl lg:text-6xl font-bold leading-tight">
              Build real work, not just a resume.
            </h1>
            <p className="mt-6 text-lg text-[#94A3B8] leading-8">
              Join CodersHive for hands-on internships across software, digital marketing,
              HR, and back-office operations. Work on live business tasks, sharpen your
              execution skills, and grow with guided mentorship.
            </p>
            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              {["6-month roles", "Rs.3k-5k stipend", "3-month appraisal"].map((item) => (
                <div key={item} className="rounded-lg border border-[#374151] bg-[#111827] p-4">
                  <p className="text-sm font-semibold text-white">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <InternshipApplicationForm />
        </div>
      </section>

      <section id="open-positions" className="px-4 sm:px-6 lg:px-8 py-16 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#F472B6]">
              Open Positions
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white">Choose your internship track</h2>
          </div>
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {internshipRoles.map((role) => (
              <Card key={role.id} className="flex flex-col" hover={false}>
                <div className="flex items-center gap-4">
                  <RoleIcon icon={role.icon} />
                  <h3 className="text-xl font-semibold text-white">{role.title}</h3>
                </div>
                <p className="mt-5 text-sm leading-6 text-[#94A3B8]">{role.description}</p>
                <ul className="mt-5 space-y-3">
                  {role.requirements.map((requirement) => (
                    <li key={requirement} className="flex gap-2 text-sm text-[#CBD5E1]">
                      <span className="mt-1 h-2 w-2 rounded-full bg-[#F472B6]" />
                      <span>{requirement}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#F472B6]">
                Alumni Work
              </p>
              <h2 className="mt-3 text-3xl font-bold text-white">Scan-worthy work profiles</h2>
            </div>
          </div>

          {profiles.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-6">
              {profiles.map((profile) => (
                <Link key={profile.id} href={`/internships/work/${profile.slug}`}>
                  <Card hover className="h-full">
                    <p className="text-sm text-[#F472B6]">{profile.batchLabel}</p>
                    <h3 className="mt-2 text-xl font-semibold text-white">{profile.name}</h3>
                    <p className="mt-1 text-[#94A3B8]">{profile.role}</p>
                    <p className="mt-4 text-sm leading-6 text-[#CBD5E1]">{profile.shortBio}</p>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-[#374151] bg-[#111827] p-8 text-[#94A3B8]">
              Employee work profiles will appear here after they are added from the admin dashboard.
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
