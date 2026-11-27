import type { Kind, Post } from '@/types';
import { db } from '@/lib/db';

export interface GetPublicPostsOptions {
  q?: string;
  kind?: Kind | '';
  sort?: 'date-desc' | 'date-asc';
}

export async function getPublicPosts(
  options: GetPublicPostsOptions = {}
): Promise<Post[]> {
  // Giả lập độ trễ 600ms để quan sát loading state
  await new Promise((resolve) => setTimeout(resolve, 600));

  const { q, kind, sort = 'date-desc' } = options;

  let result = db.posts.filter(
    (post) => post.status === 'approved' && !post.resolved
  );

  if (q && q.trim()) {
    const keyword = q.trim().toLowerCase();
    result = result.filter((post) =>
      post.title.toLowerCase().includes(keyword)
    );
  }

  if (kind && (kind === 'Thất lạc' || kind === 'Nhặt được')) {
    result = result.filter((post) => post.kind === kind);
  }

  // Sort trên bản sao mảng, không thay đổi thứ tự db.posts
  const sorted = [...result].sort((a, b) => {
    if (sort === 'date-asc') {
      return a.date.localeCompare(b.date);
    }
    // Mặc định date-desc
    return b.date.localeCompare(a.date);
  });

  return sorted;
}

export async function getPublicPostById(id: number): Promise<Post | undefined> {
  const post = db.posts.find(
    (p) => p.id === id && p.status === 'approved' && !p.resolved
  );
  return post;
}
