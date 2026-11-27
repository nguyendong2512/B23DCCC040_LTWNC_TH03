import { describe, it, expect } from 'vitest';
import {
  postInput,
  today,
  validatePost,
  type PostInput,
} from './post-validate';

describe('Kiểm tra xác thực dữ liệu bài đăng (post-validate)', () => {
  const validPostInput: PostInput = {
    title: 'Mất ví da màu nâu',
    kind: 'Thất lạc',
    category: 'Ví - giấy tờ',
    place: 'Thư viện',
    date: '2020-01-01',
    description: 'Đánh rơi ví ở bàn học tầng 2, ai thấy liên hệ giúp mình nhé',
    contactType: 'Zalo',
    contact: '0912345678',
  };

  it('input hợp lệ trả về {}', () => {
    const errors = validatePost(validPostInput);
    expect(errors).toEqual({});
  });

  it('form trống báo đủ lỗi cần thiết', () => {
    const emptyInput: PostInput = {
      title: '',
      kind: '',
      category: '',
      place: '',
      date: '',
      description: '',
      contactType: 'Zalo',
      contact: '',
    };
    const errors = validatePost(emptyInput);
    expect(errors.title).toBe('Tiêu đề tối thiểu 5 ký tự');
    expect(errors.kind).toBe('Hãy chọn loại tin');
    expect(errors.category).toBe('Hãy chọn danh mục');
    expect(errors.place).toBe('Hãy chọn địa điểm');
    expect(errors.date).toBe('Hãy chọn ngày');
    expect(errors.description).toBe('Mô tả tối thiểu 20 ký tự');
    expect(errors.contact).toBe('Số Zalo gồm 10 chữ số, bắt đầu bằng 0');
  });

  it('ngày tương lai bị từ chối', () => {
    const futureDate = '2099-12-31';
    const errors = validatePost({
      ...validPostInput,
      date: futureDate,
    });
    expect(errors.date).toBe('Ngày không được ở tương lai');
  });

  it('ngày không tồn tại bị từ chối', () => {
    const nonExistentDate = '2023-02-30';
    const errors = validatePost({
      ...validPostInput,
      date: nonExistentDate,
    });
    expect(errors.date).toBe('Hãy chọn ngày');

    const invalidAprilDate = '2023-04-31';
    const errors2 = validatePost({
      ...validPostInput,
      date: invalidAprilDate,
    });
    expect(errors2.date).toBe('Hãy chọn ngày');
  });

  it('tiêu đề quá 80 ký tự bị từ chối', () => {
    const longTitle = 'a'.repeat(81);
    const errors = validatePost({
      ...validPostInput,
      title: longTitle,
    });
    expect(errors.title).toBe('Tiêu đề tối đa 80 ký tự');
  });

  it('tiêu đề dưới 5 ký tự bị từ chối', () => {
    const shortTitle = 'Mất';
    const errors = validatePost({
      ...validPostInput,
      title: shortTitle,
    });
    expect(errors.title).toBe('Tiêu đề tối thiểu 5 ký tự');
  });

  it('contact trống báo lỗi tương ứng với contactType', () => {
    const errorsZalo = validatePost({
      ...validPostInput,
      contactType: 'Zalo',
      contact: '',
    });
    expect(errorsZalo.contact).toBe('Số Zalo gồm 10 chữ số, bắt đầu bằng 0');

    const errorsEmail = validatePost({
      ...validPostInput,
      contactType: 'Email',
      contact: '',
    });
    expect(errorsEmail.contact).toBe('Email không hợp lệ');
  });

  it('Email sai định dạng bị từ chối, Email đúng được chấp nhận', () => {
    const errorsInvalid = validatePost({
      ...validPostInput,
      contactType: 'Email',
      contact: 'invalid-email',
    });
    expect(errorsInvalid.contact).toBe('Email không hợp lệ');

    const errorsValid = validatePost({
      ...validPostInput,
      contactType: 'Email',
      contact: 'student@ptit.edu.vn',
    });
    expect(errorsValid.contact).toBeUndefined();
  });

  it('Zalo thiếu số hoặc sai đầu số bị từ chối', () => {
    const errorsTooShort = validatePost({
      ...validPostInput,
      contactType: 'Zalo',
      contact: '091234567', // 9 số
    });
    expect(errorsTooShort.contact).toBe('Số Zalo gồm 10 chữ số, bắt đầu bằng 0');

    const errorsWrongPrefix = validatePost({
      ...validPostInput,
      contactType: 'Zalo',
      contact: '1912345678', // không bắt đầu bằng 0
    });
    expect(errorsWrongPrefix.contact).toBe('Số Zalo gồm 10 chữ số, bắt đầu bằng 0');
  });

  it('contactType không hợp lệ báo lỗi ở contact', () => {
    const errors = validatePost({
      ...validPostInput,
      contactType: 'Facebook',
      contact: 'fb.com/user',
    });
    expect(errors.contact).toBe('Hãy chọn loại liên hệ');
  });

  it('chuẩn hóa dữ liệu thiếu trường, mặc định contactType là Zalo', () => {
    const raw = {
      title: 'Nhặt được thẻ SV',
    };
    const input = postInput(raw);
    expect(input.title).toBe('Nhặt được thẻ SV');
    expect(input.kind).toBe('');
    expect(input.contactType).toBe('Zalo');
    expect(input.contact).toBe('');

    const fd = new FormData();
    fd.append('title', 'Ví rơi');
    const inputFd = postInput(fd);
    expect(inputFd.title).toBe('Ví rơi');
    expect(inputFd.contactType).toBe('Zalo');
  });

  it('hàm today trả về đúng định dạng YYYY-MM-DD', () => {
    const t = today();
    expect(t).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
