'use client';

import { useActionState, useEffect, useState } from 'react';
import type { PostFormState, PostInput } from '@/lib/post-validate';
import { CATEGORIES, KINDS, PLACES } from '@/data/posts';

interface PostFormProps {
  action: (
    prevState: PostFormState,
    formData: FormData
  ) => Promise<PostFormState>;
}

const initialFormState: PostFormState = {
  errors: {},
  values: {
    contactType: 'Zalo',
  },
};

export function PostForm({ action }: PostFormProps) {
  const [state, formAction, isPending] = useActionState(
    action,
    initialFormState
  );

  const [formValues, setFormValues] = useState<Partial<PostInput>>({
    title: '',
    kind: '',
    category: '',
    place: '',
    date: '',
    description: '',
    contactType: 'Zalo',
    contact: '',
  });

  // Đồng bộ giá trị khi server trả về state (lỗi giữ nguyên dữ liệu, thành công reset form)
  useEffect(() => {
    if (state.ok) {
      setFormValues({
        title: '',
        kind: '',
        category: '',
        place: '',
        date: '',
        description: '',
        contactType: 'Zalo',
        contact: '',
      });
    } else if (state.values && Object.keys(state.values).length > 0) {
      setFormValues((prev) => ({
        ...prev,
        ...state.values,
      }));
    }
  }, [state]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="filter-card" style={{ marginTop: '24px' }}>
      <h2 style={{ marginBottom: '16px' }}>Đăng tin mới</h2>
      <form action={formAction} noValidate>
        <div className="form-group" style={{ marginBottom: '16px' }}>
          <label htmlFor="title">Tiêu đề</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formValues.title ?? ''}
            onChange={handleChange}
            placeholder="Ví dụ: Mất tai nghe không dây"
            className="form-input"
          />
          {state.errors.title && (
            <span role="alert" className="form-error">
              {state.errors.title}
            </span>
          )}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            marginBottom: '16px',
          }}
        >
          <div className="form-group">
            <label htmlFor="kind">Loại tin</label>
            <select
              id="kind"
              name="kind"
              value={formValues.kind ?? ''}
              onChange={handleChange}
              className="form-select"
            >
              <option value="">-- Chọn --</option>
              {KINDS.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
            {state.errors.kind && (
              <span role="alert" className="form-error">
                {state.errors.kind}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="category">Danh mục</label>
            <select
              id="category"
              name="category"
              value={formValues.category ?? ''}
              onChange={handleChange}
              className="form-select"
            >
              <option value="">-- Chọn --</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {state.errors.category && (
              <span role="alert" className="form-error">
                {state.errors.category}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="place">Địa điểm</label>
            <select
              id="place"
              name="place"
              value={formValues.place ?? ''}
              onChange={handleChange}
              className="form-select"
            >
              <option value="">-- Chọn --</option>
              {PLACES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
            {state.errors.place && (
              <span role="alert" className="form-error">
                {state.errors.place}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="date">Ngày</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formValues.date ?? ''}
              onChange={handleChange}
              className="form-input"
            />
            {state.errors.date && (
              <span role="alert" className="form-error">
                {state.errors.date}
              </span>
            )}
          </div>
        </div>

        <div className="form-group" style={{ marginBottom: '16px' }}>
          <label htmlFor="description">Mô tả</label>
          <textarea
            id="description"
            name="description"
            rows={4}
            value={formValues.description ?? ''}
            onChange={handleChange}
            placeholder="Mô tả chi tiết đồ vật, thời điểm, đặc điểm nhận dạng (tối thiểu 20 ký tự)..."
            className="form-textarea"
          />
          {state.errors.description && (
            <span role="alert" className="form-error">
              {state.errors.description}
            </span>
          )}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            marginBottom: '16px',
          }}
        >
          <div className="form-group">
            <label htmlFor="contactType">Loại liên hệ</label>
            <select
              id="contactType"
              name="contactType"
              value={formValues.contactType ?? 'Zalo'}
              onChange={handleChange}
              className="form-select"
            >
              <option value="Zalo">Zalo</option>
              <option value="Email">Email</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="contact">Thông tin liên hệ</label>
            <input
              type="text"
              id="contact"
              name="contact"
              value={formValues.contact ?? ''}
              onChange={handleChange}
              placeholder={
                formValues.contactType === 'Email'
                  ? 'example@ptit.edu.vn'
                  : '0912345678'
              }
              className="form-input"
            />
            {state.errors.contact && (
              <span role="alert" className="form-error">
                {state.errors.contact}
              </span>
            )}
          </div>
        </div>

        {state.message && (
          <div
            role="status"
            className={`alert-message ${
              state.ok ? 'alert-success' : 'alert-danger'
            }`}
            style={{ marginBottom: '16px' }}
          >
            {state.message}
          </div>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="btn-primary"
          style={{ height: '42px', minWidth: '140px' }}
        >
          {isPending ? 'Đang đăng tin...' : 'Đăng tin'}
        </button>
      </form>
    </div>
  );
}
