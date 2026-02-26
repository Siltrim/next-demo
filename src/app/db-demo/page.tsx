// import { prisma } from '@/shared/lib/prisma';
// import Link from 'next/link';
//
// import { addPost, deletePost } from './actions';
//
// export default async function DbDemoPage() {
//   const posts = await prisma.post.findMany({
//     orderBy: { createdAt: 'desc' },
//     include: { author: true },
//     take: 20,
//   });
//
//   return (
//     <div className='card'>
//       <h1>/db-demo</h1>
//       <p>Prisma + Server Actions: добавить/удалить посты без API routes.</p>
//
//       {/* ADD */}
//       <form
//         action={addPost}
//         style={{ display: 'grid', gap: 8, marginTop: 12 }}
//       >
//         <input
//           className='input'
//           name='title'
//           placeholder='Title'
//         />
//         <textarea
//           className='input'
//           name='body'
//           placeholder='Body'
//           rows={3}
//         />
//         <button
//           className='btn'
//           type='submit'
//         >
//           Add post
//         </button>
//       </form>
//
//       <hr style={{ margin: '16px 0', opacity: 0.2 }} />
//
//       {/* LIST */}
//       <div style={{ display: 'grid', gap: 12 }}>
//         {posts.map((p) => (
//           <div
//             key={p.id}
//             className='card'
//             style={{ padding: 12 }}
//           >
//             <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
//               <strong>{p.title}</strong>
//
//               {/* DELETE */}
//               <form action={deletePost}>
//                 <input
//                   type='hidden'
//                   name='id'
//                   value={p.id}
//                 />
//                 <button
//                   className='btn'
//                   type='submit'
//                 >
//                   Delete
//                 </button>
//               </form>
//             </div>
//
//             <div style={{ opacity: 0.8, marginTop: 6 }}>{p.body}</div>
//             <div style={{ opacity: 0.6, marginTop: 6, fontSize: 12 }}>
//               by {p.author.email} • {new Date(p.createdAt).toLocaleString()}
//             </div>
//           </div>
//         ))}
//       </div>
//
//       <div style={{ marginTop: 16 }}>
//         <Link
//           className='btn'
//           href='/'
//         >
//           ← Home
//         </Link>
//       </div>
//     </div>
//   );
// }

export default async function DbDemoPage() {
  return null;
}
