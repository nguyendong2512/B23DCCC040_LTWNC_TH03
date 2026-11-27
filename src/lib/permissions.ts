import type { Role } from '@/types';

export type Action =
  | 'post:view'
  | 'post:create'
  | 'post:resolve'
  | 'post:moderate';

export function can(role: Role | undefined, action: Action): boolean {
  if (!role) {
    // Khách vãng lai chỉ có quyền xem
    return action === 'post:view';
  }

  if (role === 'member') {
    // Thành viên: xem, đăng tin, giải quyết tin; không kiểm duyệt
    return (
      action === 'post:view' ||
      action === 'post:create' ||
      action === 'post:resolve'
    );
  }

  if (role === 'admin') {
    // Admin: xem và kiểm duyệt; không đăng tin, không giải quyết tin
    return action === 'post:view' || action === 'post:moderate';
  }

  return false;
}
