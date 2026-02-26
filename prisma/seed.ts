import { prisma } from '../src/shared/lib/prisma';

async function main() {
  const user = await prisma.user.upsert({
    where: { email: 'demo@demo.com' },
    update: {},
    create: { email: 'demo@demo.com', name: 'Demo User' },
  });

  await prisma.post.createMany({
    data: [
      { title: 'Hello Prisma', body: 'First post body', authorId: user.id },
      { title: 'Next + Prisma', body: 'Second post body', authorId: user.id },
    ],
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
