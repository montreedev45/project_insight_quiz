import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const DEFAULT_INSTITUTIONS = [
  {
    id: "c8d736f8-55b8-4363-8011-29af3f7e7561",
    name: "School 1",
  },
  {
    name: "School 2",
  },
  {
    name: "School 3",
  }
];

async function main() {
  for (const item of DEFAULT_INSTITUTIONS) {
    if (item.id) {
      await prisma.institution.upsert({
        where: { id: item.id },
        update: { name: item.name },
        create: { id: item.id, name: item.name },
      });
    } else {
      const existing = await prisma.institution.findFirst({
        where: { name: item.name },
      });

      if (!existing) {
        await prisma.institution.create({
          data: { name: item.name },
        });
      }
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error("Seed failed:", error);
    await prisma.$disconnect();
    process.exit(1);
  });