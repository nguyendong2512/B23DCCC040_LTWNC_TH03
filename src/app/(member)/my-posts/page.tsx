import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { listMine } from '@/lib/my-posts';
import { formatDate } from '@/lib/format';
import { PostForm } from '@/components/PostForm';
import { createPostAction, resolvePostAction } from './actions';
import type { Post } from '@/types';

export const metadata: Metadata = {
  title: 'Tin đăng của tôi',
  robots: {
    index: false,
    follow: false,
  },
};

interface MyPostsPageProps {
  searchParams: Promise<{
    status?: string;
    limit?: string;
  }>;
}

export default async function MyPostsPage({ searchParams }: MyPostsPageProps) {
  const session = await auth();

  if (!session?.user?.email) {
    redirect('/login?callbackUrl=%2Fmy-posts');
  }

  const { status = '', limit: limitParam } = await searchParams;

  const parsedLimit = Number.parseInt(limitParam ?? '8', 10);
  const limit = Number.isNaN(parsedLimit) || parsedLimit <= 0 ? 8 : parsedLimit;

  const validStatus =
    status === 'pending' || status === 'approved' || status === 'hidden'
      ? status
      : '';

  const { items, total } = listMine(
    session.user.email,
    validStatus,
    0,
    limit
  );

  const getStatusBadge = (post: Post) => {
    if (post.status === 'pending') {
      return <span className="badge badge-pending">Chờ duyệt</span>;
    }
    if (post.status === 'hidden') {
      return <span className="badge badge-hidden">Đã ẩn</span>;
    }
    if (post.resolved) {
      return <span className="badge badge-resolved">Đã nhận lại</span>;
    }
    return <span className="badge badge-approved">Đang hiển thị</span>;
  };

  const hasMore = items.length < total;

  return (
    <div>
      <h1>Tin đăng của tôi</h1>

      <div className="filter-card">
        <form method="GET" action="/my-posts" className="filter-form">
          <div className="form-group" style={{ flex: '0 1 200px' }}>
            <label htmlFor="status">Trạng thái tin</label>
            <select
              id="status"
              name="status"
              defaultValue={validStatus}
              className="form-select"
            >
              <option value="">Tất cả</option>
              <option value="pending">Chờ duyệt</option>
              <option value="approved">Đang hiển thị</option>
              <option value="hidden">Đã ẩn</option>
            </select>
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{ height: '40px' }}
          >
            Lọc
          </button>
        </form>
      </div>

      <p style={{ margin: '16px 0', fontWeight: 500 }}>
        {`Hiển thị ${items.length} / ${total} tin`}
      </p>

      {items.length === 0 ? (
        <p style={{ color: 'var(--gray-500)', margin: '24px 0' }}>
          Bạn chưa có tin đăng nào phù hợp.
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {items.map((post) => (
            <article
              key={post.id}
              className="post-card"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                flexDirection: 'row',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px',
              }}
            >
              <div style={{ flex: '1 1 300px' }}>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span
                    className={`badge ${
                      post.kind === 'Thất lạc' ? 'badge-lost' : 'badge-found'
                    }`}
                  >
                    {post.kind}
                  </span>
                  {getStatusBadge(post)}
                </div>
                <h3 className="post-card-title" style={{ marginTop: '8px' }}>
                  {post.status === 'approved' && !post.resolved ? (
                    <Link href={`/posts/${post.id}`}>{post.title}</Link>
                  ) : (
                    <span>{post.title}</span>
                  )}
                </h3>
                <div className="post-card-meta">
                  <span>📍 {post.place}</span>
                  <span>📅 {formatDate(post.date)}</span>
                </div>
              </div>

              <div>
                {post.status === 'approved' && !post.resolved && (
                  <form action={resolvePostAction.bind(null, post.id)}>
                    <button type="submit" className="btn-secondary">
                      Đánh dấu đã nhận lại
                    </button>
                  </form>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      <div style={{ textAlign: 'center', margin: '24px 0' }}>
        {hasMore ? (
          <Link
            href={`/my-posts?status=${validStatus}&limit=${limit + 8}`}
            className="btn-secondary"
            style={{ display: 'inline-block', padding: '10px 24px' }}
          >
            Xem thêm
          </Link>
        ) : (
          <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem' }}>
            Đã hiển thị hết tin
          </p>
        )}
      </div>

      <PostForm action={createPostAction} />
    </div>
  );
}
