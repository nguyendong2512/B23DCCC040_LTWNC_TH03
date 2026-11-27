import type { Metadata } from 'next';
import { LoginForm } from './LoginForm';

export const metadata: Metadata = {
  title: 'Đăng nhập',
  description: 'Đăng nhập vào hệ thống PTIT Found',
};

interface LoginPageProps {
  searchParams: Promise<{
    callbackUrl?: string;
  }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { callbackUrl = '/my-posts' } = await searchParams;

  return (
    <div style={{ padding: '32px 0' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '24px' }}>Đăng nhập</h1>
      <LoginForm callbackUrl={callbackUrl} />
    </div>
  );
}
