// 'use server';
//
// import { prisma } from '@/shared/lib/prisma';
// import { revalidatePath } from 'next/cache';
//
// const DEMO_EMAIL = 'demo@demo.com';
//
// async function getDemoUserId() {
//   const user = await prisma.user.upsert({
//     where: { email: DEMO_EMAIL },
//     update: {},
//     create: { email: DEMO_EMAIL, name: 'Demo User' },
//   });
//
//   return user.id;
// }
//
// export async function addPost(formData: FormData) {
//   const title = String(formData.get('title') ?? '').trim();
//   const body = String(formData.get('body') ?? '').trim();
//
//   if (!title || !body) return;
//
//   const authorId = await getDemoUserId();
//
//   await prisma.post.create({
//     data: { title, body, authorId },
//   });
//
//   // обновить серверный рендер страницы
//   revalidatePath('/db-demo');
// }
//
// export async function deletePost(formData: FormData) {
//   const id = String(formData.get('id') ?? '');
//   if (!id) return;
//
//   await prisma.post.delete({ where: { id } });
//
//   revalidatePath('/db-demo');
// }
