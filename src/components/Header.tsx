'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

export function Header() {
  const { data: session, status } = useSession();

  return (
    <header className="header">
      <div className="header-container">
        <Link href="/" className="logo">
          PTIT Found
        </Link>
        <nav className="nav">
          <Link href="/" className="nav-link">
            Trang chủ
          </Link>
          <Link href="/posts" className="nav-link">
            Tin đăng
          </Link>
          {status === 'loading' ? (
            <span className="user-loading">...</span>
          ) : session?.user ? (
            <div className="user-menu">
              <span className="user-greeting">
                Xin chào, {session.user.name || 'Người dùng'} (
                {session.user.role || 'member'})
              </span>
              <Link href="/my-posts" className="nav-link">
                Tin của tôi
              </Link>
              {session.user.role === 'admin' && (
                <Link href="/admin" className="nav-link admin-link">
                  Quản trị
                </Link>
              )}
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: '/' })}
                className="btn-logout"
              >
                Đăng xuất
              </button>
            </div>
          ) : (
            <Link href="/login" className="btn-login">
              Đăng nhập
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
