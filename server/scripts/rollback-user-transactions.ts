import { PrismaClient } from '@prisma/client';
import process from 'process';

const prisma = new PrismaClient();
const USER_EMAIL = 'allan@example.com';

async function main() {
  console.log(`Searching for user: ${USER_EMAIL}`);
  const user = await prisma.user.findUnique({
    where: { email: USER_EMAIL },
  });

  if (!user) {
    console.error(`Error: User with email "${USER_EMAIL}" not found.`);
    process.exit(1);
  }

  const userId = user.id;
  const year = 2026;
  const startDate = new Date(year, 0, 1);
  const endDate = new Date(year, 4, 31, 23, 59, 59);

  console.log(`Reversing seeding: Deleting all transactions for User ID ${userId} from ${startDate.toDateString()} to ${endDate.toDateString()}...`);

  const deleteResult = await prisma.financialRecord.deleteMany({
    where: {
      createdById: userId,
      date: {
        gte: startDate,
        lte: endDate,
      },
    },
  });

  console.log(`Successfully removed ${deleteResult.count} seeded records for user ${USER_EMAIL}.`);
}

main()
  .catch((e) => {
    console.error('Error reversing seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
