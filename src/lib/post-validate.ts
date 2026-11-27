import type { Category, Place } from '@/types';
import { CATEGORIES, PLACES } from '@/data/posts';

export interface PostInput {
  title: string;
  kind: string;
  category: string;
  place: string;
  date: string;
  description: string;
  contactType: string;
  contact: string;
}

export type PostErrors = Partial<Record<keyof PostInput, string>>;

export interface PostFormState {
  errors: PostErrors;
  values: Partial<PostInput>;
  message?: string;
  ok?: boolean;
}

export function postInput(
  raw: Record<string, unknown> | FormData
): PostInput {
  if (typeof FormData !== 'undefined' && raw instanceof FormData) {
    return {
      title: (raw.get('title') as string) ?? '',
      kind: (raw.get('kind') as string) ?? '',
      category: (raw.get('category') as string) ?? '',
      place: (raw.get('place') as string) ?? '',
      date: (raw.get('date') as string) ?? '',
      description: (raw.get('description') as string) ?? '',
      contactType: (raw.get('contactType') as string) || 'Zalo',
      contact: (raw.get('contact') as string) ?? '',
    };
  }

  const r = raw as Record<string, unknown>;
  return {
    title: typeof r.title === 'string' ? r.title : '',
    kind: typeof r.kind === 'string' ? r.kind : '',
    category: typeof r.category === 'string' ? r.category : '',
    place: typeof r.place === 'string' ? r.place : '',
    date: typeof r.date === 'string' ? r.date : '',
    description: typeof r.description === 'string' ? r.description : '',
    contactType:
      typeof r.contactType === 'string' && r.contactType.trim() !== ''
        ? r.contactType
        : 'Zalo',
    contact: typeof r.contact === 'string' ? r.contact : '',
  };
}

export function today(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function validatePost(input: PostInput): PostErrors {
  const errors: PostErrors = {};

  // a) title: trim, tối thiểu 5 → “Tiêu đề tối thiểu 5 ký tự”; tối đa 80 → “Tiêu đề tối đa 80 ký tự”.
  const trimmedTitle = input.title.trim();
  if (trimmedTitle.length < 5) {
    errors.title = 'Tiêu đề tối thiểu 5 ký tự';
  } else if (trimmedTitle.length > 80) {
    errors.title = 'Tiêu đề tối đa 80 ký tự';
  }

  // b) kind: đúng 'Thất lạc'/'Nhặt được' → “Hãy chọn loại tin”.
  if (input.kind !== 'Thất lạc' && input.kind !== 'Nhặt được') {
    errors.kind = 'Hãy chọn loại tin';
  }

  // c) category: trong CATEGORIES → “Hãy chọn danh mục”.
  if (!CATEGORIES.includes(input.category as Category)) {
    errors.category = 'Hãy chọn danh mục';
  }

  // d) place: trong PLACES → “Hãy chọn địa điểm”.
  if (!PLACES.includes(input.place as Place)) {
    errors.place = 'Hãy chọn địa điểm';
  }

  // e) date: YYYY-MM-DD và ngày tồn tại → “Hãy chọn ngày”; không lớn hơn today() → “Ngày không được ở tương lai”.
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(input.date)) {
    errors.date = 'Hãy chọn ngày';
  } else {
    const [y, m, d] = input.date.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    if (
      dt.getFullYear() !== y ||
      dt.getMonth() !== m - 1 ||
      dt.getDate() !== d
    ) {
      errors.date = 'Hãy chọn ngày';
    } else if (input.date > today()) {
      errors.date = 'Ngày không được ở tương lai';
    }
  }

  // f) description: trim, tối thiểu 20 → “Mô tả tối thiểu 20 ký tự”.
  const trimmedDesc = input.description.trim();
  if (trimmedDesc.length < 20) {
    errors.description = 'Mô tả tối thiểu 20 ký tự';
  }

  // g) contactType: chỉ 'Zalo' hoặc 'Email'; sai → lỗi ở contact “Hãy chọn loại liên hệ”.
  // h) contact:
  //    - Zalo: đúng 10 chữ số, bắt đầu 0 → “Số Zalo gồm 10 chữ số, bắt đầu bằng 0”.
  //    - Email: định dạng email hợp lệ → “Email không hợp lệ”.
  if (input.contactType !== 'Zalo' && input.contactType !== 'Email') {
    errors.contact = 'Hãy chọn loại liên hệ';
  } else if (input.contactType === 'Zalo') {
    const zaloRegex = /^0\d{9}$/;
    if (!zaloRegex.test(input.contact)) {
      errors.contact = 'Số Zalo gồm 10 chữ số, bắt đầu bằng 0';
    }
  } else if (input.contactType === 'Email') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(input.contact)) {
      errors.contact = 'Email không hợp lệ';
    }
  }

  return errors;
}
