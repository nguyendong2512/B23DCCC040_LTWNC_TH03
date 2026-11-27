'use client';

import { useActionState } from 'react';
import { loginAction } from './actions';

interface LoginFormProps {
  callbackUrl: string;
}

const initialState = { message: '' };

export function LoginForm({ callbackUrl }: LoginFormProps) {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState
  );

  return (
    <form action={formAction} className="filter-card" style={{ maxWidth: '420px', margin: '0 auto' }}>
      <input type="hidden" name="callbackUrl" value={callbackUrl} />

      <div className="form-group" style={{ marginBottom: '16px' }}>
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          required
          placeholder="sv01@ptit.edu.vn"
          className="form-input"
        />
      </div>

      <div className="form-group" style={{ marginBottom: '20px' }}>
        <label htmlFor="password">Mật khẩu</label>
        <input
          type="password"
          id="password"
          name="password"
          required
          className="form-input"
        />
      </div>

      {state?.message && (
        <div
          role="alert"
          className="alert-message alert-danger"
          style={{ marginBottom: '16px' }}
        >
          {state.message}
        </div>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="btn-primary"
        style={{ width: '100%', height: '42px' }}
      >
        {isPending ? 'Đang đăng nhập...' : 'Đăng nhập'}
      </button>

      <div style={{ marginTop: '20px', fontSize: '0.85rem', color: 'var(--gray-500)' }}>
        <p><strong>Tài khoản mẫu:</strong></p>
        <p>Thành viên: sv01@ptit.edu.vn / sv123456</p>
        <p>Thành viên: sv02@ptit.edu.vn / sv123456</p>
        <p>Quản trị: admin@ptit.edu.vn / admin123</p>
      </div>
    </form>
  );
}
