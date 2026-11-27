'use server';

import { auth } from '@/auth';
import { can } from '@/lib/permissions';
import {
  type PostFormState,
  postInput,
  validatePost,
} from '@/lib/post-validate';
import { resolvePost, submitPost } from '@/lib/my-posts';
import { revalidatePath } from 'next/cache';

export async function createPostAction(
  prevState: PostFormState,
  formData: FormData
): Promise<PostFormState> {
  const session = await auth();
  const input = postInput(formData);

  // Chuẩn hóa values để trả lại ngay cả khi không có quyền
  if (!session?.user || !can(session.user.role, 'post:create')) {
    return {
      errors: {},
      values: input,
      message: 'Không có quyền',
      ok: false,
    };
  }

  const errors = validatePost(input);
  if (Object.keys(errors).length > 0) {
    return {
      errors,
      values: input,
      ok: false,
    };
  }

  if (!session.user.email) {
    return {
      errors: {},
      values: input,
      message: 'Email người dùng không hợp lệ',
      ok: false,
    };
  }

  submitPost(session.user.email, input);
  revalidatePath('/my-posts');

  return {
    ok: true,
    errors: {},
    values: {},
    message: 'Đã gửi tin, chờ kiểm duyệt',
  };
}

export async function resolvePostAction(id: number): Promise<void> {
  const session = await auth();

  if (!session?.user || !can(session.user.role, 'post:resolve')) {
    throw new Error('Không có quyền');
  }

  if (!session.user.email) {
    throw new Error('Chưa đăng nhập');
  }

  const result = resolvePost(session.user.email, id);

  if (result === 'ok') {
    revalidatePath('/my-posts');
    revalidatePath('/');
    revalidatePath('/posts');
    revalidatePath(`/posts/${id}`);
  } else if (result === 'forbidden') {
    throw new Error('Không có quyền với tin đăng này');
  } else if (result === 'not-found') {
    throw new Error('Không tìm thấy tin đăng');
  } else if (result === 'not-approved') {
    throw new Error('Tin chưa được duyệt hoặc không thể giải quyết');
  }
}
