import type { Category, Kind, Place, Post, PostStatus } from '@/types';
import type { PostInput } from '@/lib/post-validate';
import { db } from '@/lib/db';

export interface ListMineResult {
  items: Post[];
  nextCursor: number | null;
  total: number;
}

export function listMine(
  email: string,
  status?: string,
  cursor: number = 0,
  size: number = 8
): ListMineResult {
  // Chỉ lấy tin authorEmail đúng người
  let filtered = db.posts.filter((p) => p.authorEmail === email);

  // status rỗng/không hợp lệ → không lọc; hợp lệ chỉ pending/approved/hidden
  if (
    status &&
    (status === 'pending' || status === 'approved' || status === 'hidden')
  ) {
    filtered = filtered.filter((p) => p.status === (status as PostStatus));
  }

  const total = filtered.length;
  const items = filtered.slice(cursor, cursor + size);
  const nextCursor = cursor + size < total ? cursor + size : null;

  return {
    items,
    nextCursor,
    total,
  };
}

export function submitPost(email: string, input: PostInput): Post {
  const newPost: Post = {
    id: db.nextPostId++,
    title: input.title.trim(),
    kind: input.kind as Kind,
    category: input.category as Category,
    place: input.place as Place,
    date: input.date,
    description: `${input.description.trim()}\n\nLiên hệ: ${input.contactType} ${input.contact.trim()}`,
    authorEmail: email,
    status: 'pending',
    resolved: false,
  };

  // Thêm đầu danh sách để tin mới xuất hiện trước trong Tin của tôi
  db.posts.unshift(newPost);

  return newPost;
}

export function resolvePost(
  email: string,
  id: number
): 'not-found' | 'forbidden' | 'not-approved' | 'ok' {
  const post = db.posts.find((p) => p.id === id);

  if (!post) {
    return 'not-found';
  }

  // Kiểm tra quyền sở hữu trước khi sửa
  if (post.authorEmail !== email) {
    return 'forbidden';
  }

  if (post.status !== 'approved') {
    return 'not-approved';
  }

  post.resolved = true;
  return 'ok';
}
