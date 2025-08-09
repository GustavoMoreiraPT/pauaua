import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const PARTNER_ID = "seed-partner-ecostore"; // fixed id so upsert can use a unique field

  // Upsert Partner by id (id is unique by default)
  const partner = await prisma.partner.upsert({
    where: { id: PARTNER_ID },
    update: {},
    create: { id: PARTNER_ID, name: "EcoStore", active: true },
  });

  // Create one reward if none exists for this partner (id unique too)
  const REWARD_ID = "seed-reward-10off";
  await prisma.reward.upsert({
    where: { id: REWARD_ID },
    update: {},
    create: {
      id: REWARD_ID,
      partnerId: partner.id,
      title: "10% off EcoStore",
      pointsCost: 100,
      stock: 1000,
      active: true,
    },
  });

  console.log("✅ Seeded partner + reward");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
