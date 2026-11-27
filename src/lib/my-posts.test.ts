import { describe, it, expect, beforeEach } from 'vitest';
import { listMine, submitPost, resolvePost } from './my-posts';
import { resetDb, db } from './db';
import type { PostInput } from './post-validate';

describe('Kiểm tra quản lý tin cá nhân (my-posts)', () => {
  beforeEach(() => {
    resetDb();
  });

  it('sv01 có 27 tin, trang đầu 8 tin, nextCursor là 8', () => {
    const result = listMine('sv01@ptit.edu.vn', undefined, 0, 8);
    expect(result.total).toBe(27);
    expect(result.items.length).toBe(8);
    expect(result.nextCursor).toBe(8);
  });

  it('cursor 24 còn 3 tin, nextCursor = null', () => {
    const result = listMine('sv01@ptit.edu.vn', undefined, 24, 8);
    expect(result.total).toBe(27);
    expect(result.items.length).toBe(3);
    expect(result.nextCursor).toBeNull();
  });

  it('pending của sv01 tính đúng từ seed, là 6 tin', () => {
    const result = listMine('sv01@ptit.edu.vn', 'pending', 0, 10);
    expect(result.total).toBe(6);
    expect(result.items.length).toBe(6);
  });

  it('sv02 có 9 tin, không lẫn tin sv01', () => {
    const result = listMine('sv02@ptit.edu.vn', undefined, 0, 20);
    expect(result.total).toBe(9);
    expect(result.items.every((p) => p.authorEmail === 'sv02@ptit.edu.vn')).toBe(true);
  });

  it('submitPost thêm đầu danh sách, pending, resolved=false, ghép liên hệ', () => {
    const input: PostInput = {
      title: 'Mất tai nghe Bluetooth',
      kind: 'Thất lạc',
      category: 'Khác',
      place: 'Thư viện',
      date: '2026-11-20',
      description: 'Để quên ở bàn số 5 thư viện tầng 2',
      contactType: 'Zalo',
      contact: '0987654321',
    };

    const newPost = submitPost('sv01@ptit.edu.vn', input);
    expect(newPost.id).toBe(37);
    expect(newPost.status).toBe('pending');
    expect(newPost.resolved).toBe(false);
    expect(newPost.description).toContain('Liên hệ: Zalo 0987654321');
    expect(db.posts[0].id).toBe(37);
  });

  it('resolvePost trả đúng forbidden, not-found, not-approved, ok và sửa đúng tin', () => {
    // Không tồn tại
    expect(resolvePost('sv01@ptit.edu.vn', 9999)).toBe('not-found');

    // Không thuộc quyền sở hữu (id=2 thuộc sv01, sv02 cố resolve)
    expect(resolvePost('sv02@ptit.edu.vn', 2)).toBe('forbidden');

    // Không ở trạng thái approved (id=5 là pending)
    expect(resolvePost('sv01@ptit.edu.vn', 5)).toBe('not-approved');

    // Hợp lệ (id=2 là approved của sv01)
    expect(resolvePost('sv01@ptit.edu.vn', 2)).toBe('ok');
    const post2 = db.posts.find((p) => p.id === 2);
    expect(post2?.resolved).toBe(true);
  });
});
