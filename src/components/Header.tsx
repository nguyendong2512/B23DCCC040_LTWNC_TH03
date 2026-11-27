'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

export function Header() {
  const { data: session, status } = useSession();
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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
          {session?.user && (
            <Link href="/my-posts" className="nav-link">
              Tin của tôi
            </Link>
          )}
          {session?.user?.role === 'admin' && (
            <Link href="/admin" className="nav-link admin-link">
              Quản trị
            </Link>
          )}
        </nav>

        <div className="header-right">
          {status === 'loading' ? (
            <span className="user-loading">...</span>
          ) : session?.user ? (
            <div className="user-menu" ref={dropdownRef}>
              <button
                type="button"
                className="user-greeting-btn"
                onClick={() => setShowDropdown((prev) => !prev)}
                title="Nhấn để xem thông tin sinh viên"
                aria-expanded={showDropdown}
              >
                <span className="user-avatar-icon">👤</span>
                <span className="user-greeting">
                  Xin chào, {session.user.name || 'Người dùng'} (
                  {session.user.role || 'member'})
                </span>
                <span className="dropdown-caret">▾</span>
              </button>

              <button
                type="button"
                onClick={() => signOut({ callbackUrl: '/' })}
                className="btn-logout"
              >
                Đăng xuất
              </button>

              {/* Popup hiển thị thông tin sinh viên khi click */}
              {showDropdown && (
                <div
                  className="student-info-dropdown"
                  role="dialog"
                  aria-label="Thông tin sinh viên"
                >
                  <div className="dropdown-header">
                    <h4>Thông tin sinh viên</h4>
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
                        {session.user.name || 'Chưa cập nhật'}
                      </strong>
                    </div>
                    <div className="info-row">
                      <span className="info-label">Email:</span>
                      <span className="info-value">{session.user.email}</span>
                    </div>
                    <div className="info-row">
                      <span className="info-label">Mã tài khoản:</span>
                      <span className="info-value">{session.user.id || 'N/A'}</span>
                    </div>
                    <div className="info-row">
                      <span className="info-label">Vai trò:</span>
                      <span
                        className={`badge ${
                          session.user.role === 'admin'
                            ? 'badge-lost'
                            : 'badge-found'
                        }`}
                      >
                        {session.user.role === 'admin'
                          ? 'Quản trị viên (admin)'
                          : 'Thành viên (member)'}
                      </span>
                    </div>
                  </div>
                  <div className="dropdown-footer">
                    <Link
                      href="/my-posts"
                      className="btn-secondary"
                      style={{ textAlign: 'center', width: '100%' }}
                      onClick={() => setShowDropdown(false)}
                    >
                      Xem tin đăng của tôi
                    </Link>
                  </div>
                </div>
              )}
            </div>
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
