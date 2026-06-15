import { PrismaClient, TransactionType } from '@prisma/client';
import process from 'process';

const prisma = new PrismaClient();
const USER_EMAIL = 'allan@example.com';

async function main() {
  console.log(`Searching for user: ${USER_EMAIL}`);
  const user = await prisma.user.findUnique({
    where: { email: USER_EMAIL },
  });

  if (!user) {
    console.error(`Error: User with email "${USER_EMAIL}" not found. Please register this user first!`);
    process.exit(1);
  }

  const userId = user.id;
  console.log(`Found user: ${user.name} (ID: ${userId})`);

  // --- Category Whitespace Cleanup ---
  console.log('Checking for categories with leading/trailing whitespace (e.g. "\\tUtilities")...');
  const dbCategories = await prisma.category.findMany();
  for (const cat of dbCategories) {
    const trimmedName = cat.name.trim();
    if (trimmedName !== cat.name) {
      console.log(`Found malformed category name: "${cat.name.replace(/\t/g, '\\t').replace(/\n/g, '\\n')}"`);
      const existingClean = dbCategories.find(c => c.name === trimmedName);
      if (existingClean) {
        console.log(`Merging into existing clean category: "${trimmedName}"`);
        await prisma.financialRecord.updateMany({
          where: { categoryId: cat.id },
          data: { categoryId: existingClean.id },
        });
        await prisma.category.delete({ where: { id: cat.id } });
      } else {
        console.log(`Renaming to trimmed version: "${trimmedName}"`);
        await prisma.category.update({
          where: { id: cat.id },
          data: { name: trimmedName },
        });
      }
    }
  }

  // Define standard categories to find or create
  const categoryTemplates = [
    { name: 'Salary', color: '#10B981', icon: 'briefcase', description: 'Income from stipend or job' },
    { name: 'Food', color: '#EF4444', icon: 'utensils', description: 'Restaurants, coffee, and snacks' },
    { name: 'Groceries', color: '#6366F1', icon: 'shopping-bag', description: 'Weekly household grocery shopping' },
    { name: 'Transportation', color: '#3B82F6', icon: 'car', description: 'Cab, train, fuel, and transit' },
    { name: 'Entertainment', color: '#8B5CF6', icon: 'gamepad', description: 'Movies, concerts, hobbies, and sports' },
    { name: 'Education', color: '#EC4899', icon: 'book', description: 'Courses, textbooks, and resources' },
    { name: 'Utilities', color: '#F59E0B', icon: 'bolt', description: 'Bills for electricity, water, internet' },
  ];

  console.log('Upserting categories...');
  const categoriesMap: Record<string, string> = {};

  for (const t of categoryTemplates) {
    const category = await prisma.category.upsert({
      where: { name: t.name },
      update: {},
      create: {
        name: t.name,
        color: t.color,
        icon: t.icon,
        description: t.description,
        createdById: userId,
      },
    });
    categoriesMap[t.name] = category.id;
  }

  // Delete any empty duplicate/extra categories if needed (e.g. case of double Utilities)
  const remainingCategories = await prisma.category.findMany();
  console.log('Verified categories in DB:', remainingCategories.map(c => c.name));

  const recordsToInsert: any[] = [];
  const year = 2026;

  // Seed for first 5 months: January (0) to May (4)
  for (let month = 0; month < 5; month++) {
    const stipendAmount = month < 3 ? 8000 : 15000;
    
    // Stipend (Income) on the 1st day of the month
    recordsToInsert.push({
      amount: stipendAmount,
      type: TransactionType.INCOME,
      date: new Date(year, month, 1, 10, 0, 0),
      description: 'Monthly Stipend',
      notes: `Stipend for ${new Date(year, month, 1).toLocaleString('default', { month: 'long' })}`,
      categoryId: categoriesMap['Salary'],
      createdById: userId,
    });

    // --- Utilities (Expenses) ---
    // Electricity bill on 5th
    recordsToInsert.push({
      amount: Math.floor(Math.random() * 200) + 800, // 800 - 1000
      type: TransactionType.EXPENSE,
      date: new Date(year, month, 5, 12, 0, 0),
      description: 'Electricity Bill',
      notes: 'Monthly power utility bill',
      categoryId: categoriesMap['Utilities'],
      createdById: userId,
    });

    // Internet bill on 10th
    recordsToInsert.push({
      amount: 499,
      type: TransactionType.EXPENSE,
      date: new Date(year, month, 10, 14, 0, 0),
      description: 'Broadband Internet',
      notes: 'Wifi subscription renewal',
      categoryId: categoriesMap['Utilities'],
      createdById: userId,
    });

    // Water bill on 15th
    recordsToInsert.push({
      amount: Math.floor(Math.random() * 100) + 150, // 150 - 250
      type: TransactionType.EXPENSE,
      date: new Date(year, month, 15, 9, 30, 0),
      description: 'Water Bill',
      notes: 'Water supply charges',
      categoryId: categoriesMap['Utilities'],
      createdById: userId,
    });

    // --- Education (Expenses every second month) ---
    if (month % 2 === 0) {
      recordsToInsert.push({
        amount: 400,
        type: TransactionType.EXPENSE,
        date: new Date(year, month, 12, 16, 0, 0),
        description: 'E-Books & Learning Materials',
        notes: 'Monthly study resource subscription',
        categoryId: categoriesMap['Education'],
        createdById: userId,
      });
    }

    // Loop through days of the month to generate food, transport, and entertainment
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    for (let day = 1; day <= daysInMonth; day++) {
      const currentDate = new Date(year, month, day);
      const dayOfWeek = currentDate.getDay(); // 0 = Sunday, 6 = Saturday

      // Groceries every Sunday
      if (dayOfWeek === 0) {
        recordsToInsert.push({
          amount: Math.floor(Math.random() * 200) + 500, // 500 - 700
          type: TransactionType.EXPENSE,
          date: new Date(year, month, day, 11, 0, 0),
          description: 'Weekly Groceries',
          notes: 'Fresh veggies, dairy, pantry items',
          categoryId: categoriesMap['Groceries'],
          createdById: userId,
        });
      }

      // Transit Top up every Monday
      if (dayOfWeek === 1) {
        recordsToInsert.push({
          amount: Math.floor(Math.random() * 100) + 200, // 200 - 300
          type: TransactionType.EXPENSE,
          date: new Date(year, month, day, 8, 30, 0),
          description: 'Weekly Transit Card Top-up',
          notes: 'Metro/Bus card refill',
          categoryId: categoriesMap['Transportation'],
          createdById: userId,
        });
      }

      // Commute expenses on weekdays (Mon-Fri)
      if (dayOfWeek >= 1 && dayOfWeek <= 5) {
        // Daily lunch/snacks (on 60% of weekdays)
        if (Math.random() < 0.6) {
          recordsToInsert.push({
            amount: Math.floor(Math.random() * 40) + 40, // 40 - 80
            type: TransactionType.EXPENSE,
            date: new Date(year, month, day, 13, 0, 0),
            description: Math.random() > 0.5 ? 'Lunch out' : 'Snacks',
            notes: 'Work day snack',
            categoryId: categoriesMap['Food'],
            createdById: userId,
          });
        }

        // Commute cab/auto (on 50% of weekdays)
        if (Math.random() < 0.5) {
          recordsToInsert.push({
            amount: Math.floor(Math.random() * 30) + 30, // 30 - 60
            type: TransactionType.EXPENSE,
            date: new Date(year, month, day, 18, 30, 0),
            description: 'Local Commute',
            notes: 'Evening return commute',
            categoryId: categoriesMap['Transportation'],
            createdById: userId,
          });
        }
      }

      // Weekend Entertainment (movie/outing with 20% chance on Fri or Sat)
      if (dayOfWeek === 5 || dayOfWeek === 6) {
        if (Math.random() < 0.2) {
          recordsToInsert.push({
            amount: Math.floor(Math.random() * 200) + 200, // 200 - 400
            type: TransactionType.EXPENSE,
            date: new Date(year, month, day, 20, 0, 0),
            description: 'Weekend Social Outing',
            notes: 'Spent with friends/hobbies',
            categoryId: categoriesMap['Entertainment'],
            createdById: userId,
          });
        }
      }
    }
  }

  console.log(`Generated ${recordsToInsert.length} transactions in memory. Inserting to DB...`);

  // Clear previous data for these 5 months to avoid duplicates if re-running
  const startDate = new Date(year, 0, 1);
  const endDate = new Date(year, 4, 31, 23, 59, 59);

  const deleteResult = await prisma.financialRecord.deleteMany({
    where: {
      createdById: userId,
      date: {
        gte: startDate,
        lte: endDate,
      },
    },
  });
  console.log(`Cleaned up ${deleteResult.count} existing records in the seed range to prevent duplicates.`);

  // Bulk create records
  const createdRecords = await prisma.financialRecord.createMany({
    data: recordsToInsert,
  });

  console.log(`Successfully seeded ${createdRecords.count} financial records for user ${USER_EMAIL}!`);
}

main()
  .catch((e) => {
    console.error('Error seeding user transactions:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
