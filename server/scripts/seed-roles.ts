import { PrismaClient, RoleCode } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const roles = [
    { code: RoleCode.USER },
    { code: RoleCode.ADMIN },
    { code: RoleCode.VIEWER },
    { code: RoleCode.ANALYST },
  ];

  console.log('Seeding roles...');

  for (const role of roles) {
    await prisma.role.upsert({
      where: { code: role.code },
      update: {},
      create: {
        code: role.code,
        status: true,
      },
    });
  }

  console.log('Roles seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
