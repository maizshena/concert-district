// prisma/seed.js
// membuat akun admin pertama jika belum ada

const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  const email = process.env.SEED_ADMIN_EMAIL || "admin@concertdistrict.com";
  const password = process.env.SEED_ADMIN_PASSWORD || "admin12345";

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log("akun admin sudah ada, seed dilewati");
    return;
  }

  const hashed = await bcrypt.hash(password, 10);
  await prisma.user.create({
    data: {
      name: "Super Admin",
      email,
      password: hashed,
      role: "ADMIN",
      is_verified: true,
    },
  });

  console.log(`akun admin dibuat dengan email ${email}`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
