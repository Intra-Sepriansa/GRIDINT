import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.asset.createMany({
    data: [
      {
        name: "Sample Storefront",
        path: "/uploads/sample-storefront.jpg",
        mimeType: "image/jpeg",
        size: 245678,
        tags: ["store", "promo", "front"],
      },
      {
        name: "Sample Product Grid",
        path: "/uploads/sample-grid.jpg",
        mimeType: "image/jpeg",
        size: 312400,
        tags: ["grid", "catalog"],
      },
    ],
  });

  await prisma.project.create({
    data: {
      name: "Weekly Report - Demo",
      canvas: {
        width: 1200,
        height: 800,
        background: "#f5f0e6",
        nodes: [],
      },
      metadata: {
        source: "Toko Serba Ada",
        date: new Date().toISOString(),
        notes: "Seed project for MVP",
      },
    },
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
