import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const users = [
    { name: "Sharjeel", email: "sharjeel@example.com" },
    { name: "Ahmed", email: "ahmed@example.com" },
    { name: "Sara", email: "sara@example.com" },
  ];

  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: { name: user.name },
      create: user,
    });
  }

  const products = [
    { name: "Wireless Keyboard", description: "Compact keyboard for everyday work", price: "49.99" },
    { name: "USB-C Hub", description: "Multi-port adapter for laptops", price: "29.50" },
    { name: "Monitor Stand", description: "Minimal adjustable desk stand", price: "39.00" },
  ];

  for (const product of products) {
    const existing = await prisma.product.findFirst({ where: { name: product.name } });
    if (!existing) {
      await prisma.product.create({ data: product });
    }
  }

  console.log("Seed completed.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
