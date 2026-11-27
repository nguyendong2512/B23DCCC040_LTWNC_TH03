import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PostForm } from './PostForm';
import type { PostFormState } from '@/lib/post-validate';

describe('Kiểm tra giao diện PostForm (PostForm.test.tsx)', () => {
  it('mặc định loại liên hệ là Zalo', () => {
    const mockAction = vi.fn().mockResolvedValue({
      errors: {},
      values: {},
    });

    render(<PostForm action={mockAction} />);
    const contactTypeSelect = screen.getByLabelText(/loại liên hệ/i) as HTMLSelectElement;
    expect(contactTypeSelect.value).toBe('Zalo');
  });

  it('errors hiển thị đúng từng trường khi server trả về lỗi', async () => {
    const mockAction = vi.fn().mockResolvedValue({
      errors: {
        title: 'Tiêu đề tối thiểu 5 ký tự',
        kind: 'Hãy chọn loại tin',
        category: 'Hãy chọn danh mục',
        place: 'Hãy chọn địa điểm',
        date: 'Hãy chọn ngày',
        description: 'Mô tả tối thiểu 20 ký tự',
        contact: 'Số Zalo gồm 10 chữ số, bắt đầu bằng 0',
      },
      values: {},
      ok: false,
    });

    const user = userEvent.setup();
    render(<PostForm action={mockAction} />);

    const submitBtn = screen.getByRole('button', { name: /đăng tin/i });
    await user.click(submitBtn);

    expect(await screen.findByText('Tiêu đề tối thiểu 5 ký tự')).toBeInTheDocument();
    expect(screen.getByText('Hãy chọn loại tin')).toBeInTheDocument();
    expect(screen.getByText('Hãy chọn danh mục')).toBeInTheDocument();
    expect(screen.getByText('Hãy chọn địa điểm')).toBeInTheDocument();
    expect(screen.getByText('Hãy chọn ngày')).toBeInTheDocument();
    expect(screen.getByText('Mô tả tối thiểu 20 ký tự')).toBeInTheDocument();
    expect(screen.getByText('Số Zalo gồm 10 chữ số, bắt đầu bằng 0')).toBeInTheDocument();
  });

  it('dùng userEvent điền form hợp lệ với ngày 2020-01-01, contactType Email và action nhận đúng FormData', async () => {
    let receivedFormData: FormData | null = null;
    const mockAction = vi.fn().mockImplementation(async (_prev: PostFormState, formData: FormData) => {
      receivedFormData = formData;
      return {
        errors: {},
        values: {},
        message: 'Đã gửi tin, chờ kiểm duyệt',
        ok: true,
      };
    });

    const user = userEvent.setup();
    render(<PostForm action={mockAction} />);

    await user.type(screen.getByLabelText(/tiêu đề/i), 'Nhặt được chùm chìa khóa');
    await user.selectOptions(screen.getByLabelText(/loại tin/i), 'Nhặt được');
    await user.selectOptions(screen.getByLabelText(/danh mục/i), 'Chìa khóa');
    await user.selectOptions(screen.getByLabelText(/địa điểm/i), 'Tòa A2');
    await user.type(screen.getByLabelText(/ngày/i), '2020-01-01');
    await user.type(
      screen.getByLabelText(/mô tả/i),
      'Nhặt được chùm chìa khóa xe máy tại sảnh tòa A2 lúc sáng sớm.'
    );
    await user.selectOptions(screen.getByLabelText(/loại liên hệ/i), 'Email');
    await user.type(screen.getByLabelText(/thông tin liên hệ/i), 'user@ptit.edu.vn');

    const submitBtn = screen.getByRole('button', { name: /đăng tin/i });
    await user.click(submitBtn);

    expect(mockAction).toHaveBeenCalledTimes(1);
    expect(receivedFormData).not.toBeNull();
    const fd = receivedFormData as unknown as FormData;
    expect(fd.get('title')).toBe('Nhặt được chùm chìa khóa');
    expect(fd.get('kind')).toBe('Nhặt được');
    expect(fd.get('category')).toBe('Chìa khóa');
    expect(fd.get('place')).toBe('Tòa A2');
    expect(fd.get('date')).toBe('2020-01-01');
    expect(fd.get('contactType')).toBe('Email');
    expect(fd.get('contact')).toBe('user@ptit.edu.vn');

    expect(await screen.findByText('Đã gửi tin, chờ kiểm duyệt')).toBeInTheDocument();
  });

  it('server trả "Không có quyền" kèm values → message hiện và dữ liệu không mất', async () => {
    const mockAction = vi.fn().mockResolvedValue({
      errors: {},
      values: {
        title: 'Mất laptop Dell',
        kind: 'Thất lạc',
        category: 'Khác',
        place: 'Tòa B1',
        date: '2020-01-01',
        description: 'Bỏ quên máy tính tại phòng máy tòa B1 ca chiều.',
        contactType: 'Email',
        contact: 'admin@ptit.edu.vn',
      },
      message: 'Không có quyền',
      ok: false,
    });

    const user = userEvent.setup();
    render(<PostForm action={mockAction} />);

    const submitBtn = screen.getByRole('button', { name: /đăng tin/i });
    await user.click(submitBtn);

    expect(await screen.findByText('Không có quyền')).toBeInTheDocument();
    expect((screen.getByLabelText(/tiêu đề/i) as HTMLInputElement).value).toBe('Mất laptop Dell');
    expect((screen.getByLabelText(/loại liên hệ/i) as HTMLSelectElement).value).toBe('Email');
    expect((screen.getByLabelText(/thông tin liên hệ/i) as HTMLInputElement).value).toBe('admin@ptit.edu.vn');
  });
});
