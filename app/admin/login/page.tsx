import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import AdminLoginForm from "../AdminLoginForm";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) redirect("/admin");

  return (
    <main className="min-h-screen bg-[#0A1628] pt-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <AdminLoginForm />
      </div>
    </main>
  );
}
