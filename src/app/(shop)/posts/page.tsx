import Link from 'next/link';
import { getPublicPosts } from '@/lib/posts';
import { formatDate } from '@/lib/format';
import type { Kind } from '@/types';

interface PostsPageProps {
  searchParams: Promise<{
    q?: string;
    kind?: string;
    sort?: string;
  }>;
}

function getRenderTimeString(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}

export default async function PostsPage({ searchParams }: PostsPageProps) {
  const { q = '', kind = '', sort = 'date-desc' } = await searchParams;

  const validKind = (kind === 'Thất lạc' || kind === 'Nhặt được') ? (kind as Kind) : '';
  const validSort = sort === 'date-asc' ? 'date-asc' : 'date-desc';

  const posts = await getPublicPosts({
    q,
    kind: validKind,
    sort: validSort,
  });

  const renderTime = getRenderTimeString();

  return (
    <div>
      <h1>Danh sách tin đăng</h1>

      <div className="time-badge">
        Render lúc: <time>{renderTime}</time>
      </div>

      <div className="filter-card">
        <form method="GET" action="/posts" className="filter-form">
          <div className="form-group">
            <label htmlFor="q">Tìm kiếm</label>
            <input
              type="text"
              id="q"
              name="q"
              defaultValue={q}
              placeholder="Nhập tiêu đề cần tìm..."
              className="form-input"
            />
          </div>

          <div className="form-group" style={{ flex: '0 1 160px' }}>
            <label htmlFor="kind">Loại tin</label>
            <select id="kind" name="kind" defaultValue={validKind} className="form-select">
              <option value="">Tất cả</option>
              <option value="Thất lạc">Thất lạc</option>
              <option value="Nhặt được">Nhặt được</option>
            </select>
          </div>

          <div className="form-group" style={{ flex: '0 1 160px' }}>
            <label htmlFor="sort">Sắp xếp</label>
            <select id="sort" name="sort" defaultValue={validSort} className="form-select">
              <option value="date-desc">Mới nhất</option>
              <option value="date-asc">Cũ nhất</option>
            </select>
          </div>

          <button type="submit" className="btn-primary" style={{ height: '40px' }}>
            Lọc
          </button>
        </form>
      </div>

      <p style={{ margin: '16px 0', fontWeight: 500 }}>
        {`Có ${posts.length} tin đang hiển thị`}
      </p>

      {posts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--gray-500)' }}>
          <p>Không có tin nào phù hợp</p>
        </div>
      ) : (
        <div className="posts-grid">
          {posts.map((post) => (
            <article key={post.id} className="post-card">
              <div>
                <span
                  className={`badge ${
                    post.kind === 'Thất lạc' ? 'badge-lost' : 'badge-found'
                  }`}
                >
                  {post.kind}
                </span>
              </div>
              <h3 className="post-card-title">
                <Link href={`/posts/${post.id}`}>{post.title}</Link>
              </h3>
              <div className="post-card-meta">
                <span>📍 {post.place}</span>
                <span>📅 {formatDate(post.date)}</span>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--gray-700)' }}>
                {post.description}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
