import { describe, it, expect } from 'vitest';
import { formatDate } from './format';

describe('Kiểm tra định dạng ngày (formatDate)', () => {
  it('chuyển đổi 2026-11-05 sang 05/11/2026', () => {
    expect(formatDate('2026-11-05')).toBe('05/11/2026');
  });

  it('xử lý chuỗi rỗng hoặc định dạng không hợp lệ', () => {
    expect(formatDate('')).toBe('');
    expect(formatDate('invalid-date')).toBe('invalid-date');
  });
});
