import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { can } from '@/lib/permissions';
import { db } from '@/lib/db';
import { formatDate } from '@/lib/format';
import { moderatePost } from './actions';

export const metadata: Metadata = {
  title: 'Kiểm duyệt tin đăng',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const session = await auth();

  if (!session?.user || !can(session.user.role, 'post:moderate')) {
    redirect('/forbidden');
  }

  const pendingCount = db.posts.filter((p) => p.status === 'pending').length;
  const approvedCount = db.posts.filter((p) => p.status === 'approved').length;
  const hiddenCount = db.posts.filter((p) => p.status === 'hidden').length;

  const pendingPosts = db.posts.filter((p) => p.status === 'pending');

  return (
    <div>
      <h1>Kiểm duyệt tin đăng</h1>

      <div
        className="filter-card"
        style={{
          display: 'flex',
          gap: '24px',
          fontWeight: 600,
          backgroundColor: '#fff',
        }}
      >
        <span>Chờ duyệt: {pendingCount}</span>
        <span>|</span>
        <span>Đang hiển thị: {approvedCount}</span>
        <span>|</span>
        <span>Đã ẩn: {hiddenCount}</span>
      </div>

      <h2 style={{ marginTop: '24px' }}>Tin chờ duyệt ({pendingPosts.length})</h2>

      {pendingPosts.length === 0 ? (
        <p style={{ color: 'var(--gray-500)', marginTop: '16px' }}>
          Hiện không có tin nào đang chờ duyệt.
        </p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Tiêu đề</th>
              <th>Ngày</th>
              <th>Người đăng</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {pendingPosts.map((post) => {
              const handleApprove = moderatePost.bind(null, post.id, 'approved');
              const handleHide = moderatePost.bind(null, post.id, 'hidden');

              return (
                <tr key={post.id}>
                  <td>{post.title}</td>
                  <td>{formatDate(post.date)}</td>
                  <td>{post.authorEmail}</td>
                  <td>
                    <div className="table-actions">
                      <form action={handleApprove}>
                        <button type="submit" className="btn-success">
                          Duyệt
                        </button>
                      </form>
                      <form action={handleHide}>
                        <button type="submit" className="btn-danger">
                          Ẩn
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}
