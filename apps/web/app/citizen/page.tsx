import { prisma } from "@repo/database";
// import { CitizenStats } from "@/components/citizen/CitizenStats";
import CitizenStats from "@/components/citizen/CitizenStats";
import CitizenTable from "@/components/citizen/CitizenTable";

export default async function CitizenPage() {
  // 1. Fetch Data (Mapping Database 'warga' -> English Variables)
  const totalCitizen = await prisma.warga.count();
  const permanentCitizen = await prisma.warga.count({ where: { status: "TETAP" } });

  // Asumsi 'KONTRAK' = Temporary/Immigrant
  const temporaryCitizen = await prisma.warga.count({ where: { status: "KONTRAK" } });

  // Dummy gender calculation
  const male = Math.floor(totalCitizen * 0.6);
  const female = totalCitizen - male;

  // 2. Fetch Data Table
  const citizenList = await prisma.warga.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="p-8 min-h-screen bg-slate-50/50">
      {/* Page Header (English) */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Citizens Data</h1>
        <p className="text-slate-500">Manage residents information, residency status, and mutations.</p>
      </div>

      {/* Component 1: Stats Cards */}
      <CitizenStats total={totalCitizen} stay={permanentCitizen} immigrant={temporaryCitizen} man={male} woman={female} />

      {/* Component 2: Table */}
      <CitizenTable data={citizenList} />
    </div>
  );
}
