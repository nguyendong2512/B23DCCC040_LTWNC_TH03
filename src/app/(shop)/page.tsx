import Link from 'next/link';
import { getPublicPosts } from '@/lib/posts';
import { formatDate } from '@/lib/format';

export default async function HomePage() {
  const allPublicPosts = await getPublicPosts({ sort: 'date-desc' });
  const totalCount = allPublicPosts.length;
  const recentPosts = allPublicPosts.slice(0, 4);

  return (
    <div>
      <section
        style={{
          textAlign: 'center',
          padding: '44px 20px',
          margin: '0 0 36px',
          background:
            'linear-gradient(135deg, #fff1f2 0%, #ffffff 50%, #eff6ff 100%)',
          borderRadius: 'var(--border-radius-lg)',
          border: '1px solid var(--gray-200)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <h1 style={{ fontSize: '2.1rem', marginBottom: '12px' }}>
          PTIT Found – Tìm đồ thất lạc
        </h1>
        <p
          style={{
            fontSize: '1rem',
            color: 'var(--gray-600)',
            marginBottom: '20px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: '#ffffff',
            padding: '6px 16px',
            borderRadius: 'var(--border-radius-full)',
            border: '1px solid var(--gray-200)',
            boxShadow: 'var(--shadow-xs)',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: 'var(--success)',
            }}
          />
          {`${totalCount} tin đang hiển thị`}
        </p>
        <div>
          <Link
            href="/posts"
            className="btn-primary"
            style={{
              display: 'inline-flex',
              padding: '10px 24px',
              fontSize: '1rem',
            }}
          >
            Xem tất cả tin
          </Link>
        </div>
      </section>

      <section>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px',
          }}
        >
          <h2>Tin mới nhất</h2>
          <Link
            href="/posts"
            style={{ fontSize: '0.9rem', fontWeight: 600 }}
          >
            Xem thêm →
          </Link>
        </div>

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
              <p
                style={{
                  fontSize: '0.92rem',
                  color: 'var(--gray-600)',
                  lineHeight: 1.5,
                }}
              >
                {post.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
