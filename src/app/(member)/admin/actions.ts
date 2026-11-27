'use server';

import { auth } from '@/auth';
import { can } from '@/lib/permissions';
import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function moderatePost(
  id: number,
  status: 'approved' | 'hidden'
): Promise<void> {
  const session = await auth();
  if (!session?.user || !can(session.user.role, 'post:moderate')) {
    throw new Error('Không có quyền');
  }

  if (status !== 'approved' && status !== 'hidden') {
    throw new Error('Trạng thái không hợp lệ');
  }

  const post = db.posts.find((p) => p.id === id);
  if (!post || post.status !== 'pending') {
    throw new Error('Chỉ có thể kiểm duyệt tin đang chờ duyệt');
  }

  post.status = status;

  revalidatePath('/admin');
  revalidatePath('/');
  revalidatePath('/posts');
  revalidatePath(`/posts/${id}`);
}
