import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // 1. Buat User Admin & Ketua RT
  const admin = await prisma.user.upsert({
    where: { email: "admin@rt005.com" },
    update: {},
    create: {
      email: "admin@rt005.com",
      password: "admin005",
      name: "Admin Ganteng",
      role: "ADMIN_RT",
    },
  });

  const ketua = await prisma.user.upsert({
    where: { email: "pakrt@rt005.com" },
    update: {},
    create: {
      email: "pakrt@rt005.com",
      password: "pakrt123",
      name: "Bapak Budi (Ketua RT)",
      role: "KETUA_RT",
    },
  });

  console.log({ admin, ketua });

  // 2. Buat 1 Kartu Keluarga Contoh
  const kk = await prisma.kartuKeluarga.create({
    data: {
      nomorKK: "3201012505990001",
      kepalaKeluarga: "Bagas Dwiprasandi",
      alamat: "Jl. Melati No. 5",
      warga: {
        create: [
          {
            nik: "31750620079920012",
            nama: "Bagas Dwiprasandi",
            jenisKelamin: "Laki-laki",
            tempatLahir: "Jakarta",
            tanggalLahir: new Date("1999-07-20"),
            pekerjaan: "Fullstack Development",
            status: "TETAP",
          },
          {
            nik: "3201012505990002",
            nama: "Siti Aminah",
            jenisKelamin: "Perempuan",
            tempatLahir: "Bandung",
            tanggalLahir: new Date("2000-01-01"),
            pekerjaan: "Ibu Rumah Tangga",
            status: "TETAP",
          },
        ],
      },
    },
  });

  console.log("Seeding KK & Warga aman:", kk);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
