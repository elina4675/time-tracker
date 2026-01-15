import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const projects = [
    { name: 'Viso Internal' },
    { name: 'Client A' },
    { name: 'Client B' },
    { name: 'Personal Development' },
    { name: 'Research' },
  ];

  // додаємо кожен проєкт в базу даних
  for (const project of projects) {
    // upsert = update or insert 
    await prisma.project.upsert({
      where: { name: project.name },  // шукаємо за назвою
      update: {},                      // знайдено - нічого не змінюємо
      create: project,                 // не знайдено - створюємо
    });
  }

  console.log('Projects seeded successfully');
}

// функція з обробкою помилок
main()
  .catch((e) => {
    console.error(e);
    process.exit(1);  // виходимо з кодом помилки
  })
  .finally(async () => {
    await prisma.$disconnect();  // !!завжди відключаємось від БД!!
  });