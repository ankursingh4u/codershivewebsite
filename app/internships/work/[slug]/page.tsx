import { notFound } from "next/navigation";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { getPrisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  try {
    const profile = await getPrisma().employeeProfile.findUnique({
      where: { slug: params.slug },
    });

    if (!profile || !profile.isPublic) {
      return { title: "Work Profile | CodersHive" };
    }

    return {
      title: `${profile.name} | CodersHive Work Profile`,
      description: profile.shortBio,
    };
  } catch {
    return { title: "Work Profile | CodersHive" };
  }
}

export default async function EmployeeWorkPage({ params }: { params: { slug: string } }) {
  const profile = await getPrisma().employeeProfile.findUnique({
    where: { slug: params.slug },
  });

  if (!profile || !profile.isPublic) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#0A1628] pt-28 px-4 sm:px-6 lg:px-8 pb-16">
      <div className="max-w-4xl mx-auto">
        <Card hover={false} className="p-8 lg:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#F472B6]">
            CodersHive Work Profile
          </p>
          <div className="mt-6 flex flex-col md:flex-row gap-6 md:items-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-[#7C3AED]/15 text-3xl font-bold text-white">
              {profile.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={profile.photoUrl}
                  alt={profile.name}
                  className="h-full w-full rounded-2xl object-cover"
                />
              ) : (
                profile.name
                  .split(" ")
                  .map((part) => part[0])
                  .slice(0, 2)
                  .join("")
              )}
            </div>
            <div>
              <h1 className="text-3xl lg:text-5xl font-bold text-white">{profile.name}</h1>
              <p className="mt-2 text-lg text-[#94A3B8]">{profile.role}</p>
              <p className="mt-1 text-sm text-[#F472B6]">{profile.batchLabel}</p>
            </div>
          </div>
          <p className="mt-8 text-lg leading-8 text-[#CBD5E1]">{profile.shortBio}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <span key={skill} className="rounded-full bg-[#1F2937] px-3 py-1 text-sm text-[#CBD5E1]">
                {skill}
              </span>
            ))}
          </div>
          <a href={`/api/employee-work/${profile.slug}`} target="_blank" rel="noreferrer">
            <Button className="mt-8">
              Open {profile.workType === "PDF" ? "Work PDF" : "Work Link"}
            </Button>
          </a>
        </Card>
      </div>
    </main>
  );
}
