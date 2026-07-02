import { companyDetailRows } from "@/lib/company-info";

export default function CompanyDetails() {
  return (
    <section className="rounded-xl border border-[#374151] bg-[#111827] p-5">
      <h2 className="text-2xl font-semibold text-white mb-4">Company Details</h2>
      <dl className="grid gap-4 text-[#94A3B8]">
        {companyDetailRows.map(([label, value]) => (
          <div key={label} className="grid gap-1 sm:grid-cols-[160px_1fr]">
            <dt className="text-sm font-semibold text-white">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
