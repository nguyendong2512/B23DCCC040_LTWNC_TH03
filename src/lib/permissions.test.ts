import { describe, it, expect } from 'vitest';
import { can } from './permissions';

describe('Kiểm tra phân quyền (permissions)', () => {
  it('guest chỉ có quyền xem tin', () => {
    expect(can(undefined, 'post:view')).toBe(true);
    expect(can(undefined, 'post:create')).toBe(false);
    expect(can(undefined, 'post:resolve')).toBe(false);
    expect(can(undefined, 'post:moderate')).toBe(false);
  });

  it('member tạo và resolve được nhưng không có quyền moderate', () => {
    expect(can('member', 'post:view')).toBe(true);
    expect(can('member', 'post:create')).toBe(true);
    expect(can('member', 'post:resolve')).toBe(true);
    expect(can('member', 'post:moderate')).toBe(false);
  });

  it('admin moderate được nhưng không tạo hay resolve được', () => {
    expect(can('admin', 'post:view')).toBe(true);
    expect(can('admin', 'post:moderate')).toBe(true);
    expect(can('admin', 'post:create')).toBe(false);
    expect(can('admin', 'post:resolve')).toBe(false);
  });

  it('role không hợp lệ trả về false', () => {
    // @ts-expect-error test trường hợp role không hợp lệ
    expect(can('invalid_role', 'post:view')).toBe(false);
  });
});
