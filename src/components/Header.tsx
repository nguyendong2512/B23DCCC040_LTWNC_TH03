'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { usePathname } from 'next/navigation';
import { logoutAction } from '@/app/actions/auth';
import type { Role } from '@/types';

interface UserInfo {
  name?: string | null;
  email?: string | null;
  role?: Role | null;
  id?: string | null;
}

export function Header() {
  const { data: session, status, update } = useSession();
  const pathname = usePathname();
  const [showDropdown, setShowDropdown] = useState(false);
  const [directUser, setDirectUser] = useState<UserInfo | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isLoginPage = Boolean(
    pathname && (pathname === '/login' || pathname.startsWith('/login'))
  );

  // Đồng bộ session khi đổi đường dẫn (sau khi đăng nhập/đăng xuất)
  useEffect(() => {
    if (isLoginPage) {
      setDirectUser(null);
      setShowDropdown(false);
      return;
    }

    update().catch(() => {});
    fetch('/api/auth/session')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.user) {
          setDirectUser(data.user);
        } else {
          setDirectUser(null);
        }
      })
      .catch(() => {});
  }, [pathname, isLoginPage, update]);

  // Đóng dropdown khi click ra bên ngoài
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Ở trang đăng nhập (/login), tuyệt đối không hiển thị thông tin người dùng cũ
  const currentUser = isLoginPage ? null : (session?.user || directUser);

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <Link href="/" className="logo">
            PTIT Found
          </Link>
        </div>

        <nav className="header-center">
          <Link href="/" className="nav-link">
            Trang chủ
          </Link>
          <Link href="/posts" className="nav-link">
            Tin đăng
          </Link>
          {currentUser && (
            <Link href="/my-posts" className="nav-link">
              Tin của tôi
            </Link>
          )}
          {currentUser?.role === 'admin' && (
            <Link href="/admin" className="nav-link admin-link">
              Quản trị
            </Link>
          )}
        </nav>

        <div className="header-right">
          {currentUser ? (
            <div className="user-menu" ref={dropdownRef}>
              <button
                type="button"
                className="user-greeting-btn"
                onClick={() => setShowDropdown((prev) => !prev)}
                title="Nhấn để xem thông tin người dùng / sinh viên"
                aria-expanded={showDropdown}
              >
                <span className="user-avatar-icon">👤</span>
                <span className="user-greeting">
                  Xin chào, {currentUser.name || 'Người dùng'} (
                  {currentUser.role || 'member'})
                </span>
                <span className="dropdown-caret">▾</span>
              </button>

              <form action={logoutAction} style={{ display: 'inline' }}>
                <button type="submit" className="btn-logout">
                  Đăng xuất
                </button>
              </form>

              {/* Popup hiển thị thông tin người dùng / quản trị viên khi click */}
              {showDropdown && (
                <div
                  className="student-info-dropdown"
                  role="dialog"
                  aria-label="Thông tin người dùng"
                >
                  <div className="dropdown-header">
                    <h4>
                      {currentUser.role === 'admin'
                        ? 'Thông tin Quản trị viên'
                        : 'Thông tin Sinh viên'}
                    </h4>
                    <button
                      type="button"
                      className="btn-close-dropdown"
                      onClick={() => setShowDropdown(false)}
                      aria-label="Đóng"
                    >
                      ×
                    </button>
                  </div>
                  <div className="student-info-body">
                    <div className="info-row">
                      <span className="info-label">Họ và tên:</span>
                      <strong className="info-value">
                        {currentUser.name || 'Chưa cập nhật'}
                      </strong>
                    </div>
                    <div className="info-row">
                      <span className="info-label">Email:</span>
                      <span className="info-value">{currentUser.email}</span>
                    </div>
                    <div className="info-row">
                      <span className="info-label">Mã tài khoản:</span>
                      <span className="info-value">
                        {currentUser.id || 'N/A'}
                      </span>
                    </div>
                    <div className="info-row">
                      <span className="info-label">Vai trò:</span>
                      <span
                        className={`badge ${
                          currentUser.role === 'admin'
                            ? 'badge-lost'
                            : 'badge-found'
                        }`}
                      >
                        {currentUser.role === 'admin'
                          ? 'Quản trị viên (admin)'
                          : 'Thành viên (member)'}
                      </span>
                    </div>
                  </div>
                  <div
                    className="dropdown-footer"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                    }}
                  >
                    {currentUser.role === 'admin' ? (
                      <Link
                        href="/admin"
                        className="btn-secondary"
                        style={{ textAlign: 'center', width: '100%' }}
                        onClick={() => setShowDropdown(false)}
                      >
                        Trang quản trị tin đăng
                      </Link>
                    ) : (
                      <Link
                        href="/my-posts"
                        className="btn-secondary"
                        style={{ textAlign: 'center', width: '100%' }}
                        onClick={() => setShowDropdown(false)}
                      >
                        Xem tin đăng của tôi
                      </Link>
                    )}

                    <form action={logoutAction} style={{ width: '100%' }}>
                      <button
                        type="submit"
                        className="btn-danger"
                        style={{
                          width: '100%',
                          padding: '8px 12px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px',
                        }}
                      >
                        Đăng xuất
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </div>
          ) : status === 'loading' && !isLoginPage ? (
            <span className="user-loading">...</span>
          ) : (
            <Link href="/login" className="btn-login">
              Đăng nhập
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
