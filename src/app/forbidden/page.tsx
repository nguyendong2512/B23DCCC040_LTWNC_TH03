import Link from 'next/link';

export default function ForbiddenPage() {
  return (
    <div style={{ textAlign: 'center', padding: '64px 0' }}>
      <h1>403 – Cấm truy cập</h1>
      <p
        style={{
          color: 'var(--danger)',
          margin: '16px 0',
          fontSize: '1.1rem',
          fontWeight: 500,
        }}
      >
        Bạn không có quyền truy cập trang này
      </p>
      <Link href="/" className="btn-primary" style={{ display: 'inline-block' }}>
        Quay lại trang chủ
      </Link>
    </div>
  );
}
