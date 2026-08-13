import {
  MEDICAL_TAXONOMY_VERSION,
  validateTaxonomy,
  doctorSystems,
  getHospitalTypes,
  getHospitalDepartments,
  getLabSpecializations,
  getDiagnosticImagingTypes,
  getAlliedHealthProfessions,
  getVeterinaryAnimalTypes,
  getVeterinarySpecialties,
  getVeterinaryServiceTypes,
  searchableTaxonomy,
} from "@/data/medical-categories";

export const metadata = {
  title: "Taxonomy Audit — SureCure",
  description: "Medical category taxonomy validation and coverage report.",
};

export default function TaxonomyAuditPage() {
  const result = validateTaxonomy();
  const systems = doctorSystems;

  const totalDoctors = doctorSystems.reduce(
    (acc: number, s) => acc + s.groups.reduce((g: number, group) => g + group.categories.length, 0),
    0
  );

  const coverage = [
    { label: "Doctor Specialties", count: totalDoctors },
    { label: "Hospital Types", count: getHospitalTypes().length },
    { label: "Hospital Departments", count: getHospitalDepartments().length },
    { label: "Lab Specializations", count: getLabSpecializations().length },
    { label: "Imaging Types", count: getDiagnosticImagingTypes().length },
    { label: "Allied Health Professions", count: getAlliedHealthProfessions().length },
    { label: "Veterinary Categories", count: getVeterinaryAnimalTypes().length + getVeterinarySpecialties().length + getVeterinaryServiceTypes().length },
    { label: "Total Searchable Entries", count: searchableTaxonomy.length },
  ];

  return (
    <main className="min-h-screen bg-[#FAF9F6] p-6 md:p-10">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="border-b border-[#C8CAC5] pb-4">
          <h1 className="text-[24px] font-black text-[#141716]">Medical Taxonomy Audit</h1>
          <p className="text-[13px] text-[#68645C]">Version <code className="font-mono text-[#173F38]">{MEDICAL_TAXONOMY_VERSION}</code> from <code>src/data/medical-categories</code></p>
        </div>

        <div className={`p-4 rounded-[12px] border ${result.ok ? "bg-[#EAF8F4] border-[#128C7E] text-[#0B6B5E]" : "bg-[#FEF2F2] border-[#EF4444] text-[#B91C1C]"}`}>
          <p className="font-bold text-[14px]">{result.ok ? "Taxonomy validation passed" : "Taxonomy validation failed"}</p>
        </div>

        <section>
          <h2 className="text-[16px] font-black text-[#141716] mb-3">Coverage</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {coverage.map((item) => (
              <div key={item.label} className="bg-white rounded-[12px] border border-[#E9E4DA] p-4">
                <p className="text-[22px] font-black text-[#173F38]">{item.count}</p>
                <p className="text-[12px] text-[#68645C] uppercase tracking-wider font-bold">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        {result.duplicateIds.length > 0 && (
          <section className="bg-white rounded-[12px] border border-[#E9E4DA] p-4">
            <h2 className="text-[16px] font-black text-[#141716] mb-2">Duplicate IDs</h2>
            <ul className="list-disc pl-5 text-[13px] text-[#57544E]">
              {result.duplicateIds.map((id) => <li key={id}>{id}</li>)}
            </ul>
          </section>
        )}

        {result.missingLabels.length > 0 && (
          <section className="bg-white rounded-[12px] border border-[#E9E4DA] p-4">
            <h2 className="text-[16px] font-black text-[#141716] mb-2">Missing Labels</h2>
            <ul className="list-disc pl-5 text-[13px] text-[#57544E]">
              {result.missingLabels.map((e) => <li key={e.id}>{e.id} ({e.namespace})</li>)}
            </ul>
          </section>
        )}

        {result.invalidBreadcrumbs.length > 0 && (
          <section className="bg-white rounded-[12px] border border-[#E9E4DA] p-4">
            <h2 className="text-[16px] font-black text-[#141716] mb-2">Invalid Breadcrumbs</h2>
            <ul className="list-disc pl-5 text-[13px] text-[#57544E]">
              {result.invalidBreadcrumbs.map((e) => <li key={e.id}>{e.id}</li>)}
            </ul>
          </section>
        )}

        <section className="bg-white rounded-[12px] border border-[#E9E4DA] p-4">
          <h2 className="text-[16px] font-black text-[#141716] mb-2">All Medical Systems</h2>
          <div className="space-y-2">
            {systems.map((s) => (
              <div key={s.id} className="flex items-center justify-between text-[13px]">
                <span className="font-bold text-[#141716]">{s.label}</span>
                <span className="text-[#68645C]">{s.groups.length} groups</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
