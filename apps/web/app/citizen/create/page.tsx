import { CitizenForm } from "@/components/citizen/form/CitizenForm";

export default function CreateCitizenPage() {
  // Panggil Master Form, isEdit default-nya false (Mode Tambah)
  return <CitizenForm isEdit={false} />;
}
