import Link from 'next/link';
import { getPublicPosts } from '@/lib/posts';
import { formatDate } from '@/lib/format';

export default async function HomePage() {
  const allPublicPosts = await getPublicPosts({ sort: 'date-desc' });
  const totalCount = allPublicPosts.length;
  const recentPosts = allPublicPosts.slice(0, 4);

  return (
    <div>
      <section style={{ textAlign: 'center', margin: '24px 0 32px' }}>
        <h1>PTIT Found – Tìm đồ thất lạc</h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--gray-700)', marginBottom: '8px' }}>
          {`${totalCount} tin đang hiển thị`}
        </p>
        <Link href="/posts" className="btn-primary" style={{ display: 'inline-block' }}>
          Xem tất cả tin
        </Link>
      </section>

      <section>
        <h2>Tin mới nhất</h2>
        <div className="posts-grid">
          {recentPosts.map((post) => (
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
      </section>
    </div>
  );
}
