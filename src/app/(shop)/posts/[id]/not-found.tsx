import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '64px 0' }}>
      <h1>Không tìm thấy tin đăng</h1>
      <p style={{ color: 'var(--gray-500)', margin: '16px 0' }}>
        Tin đăng bạn đang tìm kiếm không tồn tại, đã bị ẩn hoặc chưa được phê duyệt.
      </p>
      <Link href="/posts" className="btn-primary" style={{ display: 'inline-block' }}>
        Quay lại danh sách tin
      </Link>
    </div>
  );
}
