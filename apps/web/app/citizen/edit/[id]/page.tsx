import { CitizenForm } from "@/components/citizen/form/CitizenForm";

export default async function EditCitizenPage({ params }: { params: Promise<{ id: string }> }) {
  // Ambil ID dari URL (Standar Next.js 15)
  const { id } = await params;

  // Panggil Master Form, isEdit di-set true (Mode Edit)
  return <CitizenForm isEdit={true} citizenId={id} />;
}
