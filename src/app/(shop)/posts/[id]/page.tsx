import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPublicPostById, getPublicPosts } from '@/lib/posts';
import { formatDate } from '@/lib/format';

interface PostDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export const revalidate = 30;

export async function generateStaticParams() {
  const publicPosts = await getPublicPosts({ sort: 'date-desc' });
  return publicPosts.slice(0, 10).map((post) => ({
    id: String(post.id),
  }));
}

export async function generateMetadata({
  params,
}: PostDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const post = await getPublicPostById(Number(id));

  if (!post) {
    return {
      title: 'Không tìm thấy tin đăng',
    };
  }

  return {
    title: `${post.title} – ${post.place}`,
    description: post.description,
  };
}

function getUpdateTimeString(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}

export default async function PostDetailPage({ params }: PostDetailPageProps) {
  const { id } = await params;
  const postId = Number(id);

  if (Number.isNaN(postId)) {
    notFound();
  }

  const post = await getPublicPostById(postId);

  if (!post) {
    notFound();
  }

  const updateTime = getUpdateTimeString();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Trang chủ',
        item: 'http://localhost:3000',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Tin đăng',
        item: 'http://localhost:3000/posts',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: `http://localhost:3000/posts/${post.id}`,
      },
    ],
  };

  const safeJsonLd = JSON.stringify(jsonLd).replace(/</g, '\\u003c');

  return (
    <div className="post-detail">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd }}
      />

      <div className="time-badge">
        Cập nhật lúc: <time>{updateTime}</time>
      </div>

      <h1>{post.title}</h1>

      <div className="post-detail-meta">
        <div>
          <strong>Loại tin: </strong>
          <span
            className={`badge ${
              post.kind === 'Thất lạc' ? 'badge-lost' : 'badge-found'
            }`}
          >
            {post.kind}
          </span>
        </div>
        <div>
          <strong>Danh mục: </strong>
          <span>{post.category}</span>
        </div>
        <div>
          <strong>Địa điểm: </strong>
          <span>📍 {post.place}</span>
        </div>
        <div>
          <strong>Ngày: </strong>
          <span>📅 {formatDate(post.date)}</span>
        </div>
        <div>
          <strong>Người đăng: </strong>
          <span>{post.authorEmail}</span>
        </div>
      </div>

      <div className="post-detail-description">
        <h3>Mô tả chi tiết</h3>
        <p>{post.description}</p>
      </div>
    </div>
  );
}
