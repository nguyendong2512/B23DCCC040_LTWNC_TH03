'use server';

import { signIn } from '@/auth';

export interface LoginFormState {
  message?: string;
}

export async function loginAction(
  prevState: LoginFormState,
  formData: FormData
): Promise<LoginFormState> {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const callbackUrl = (formData.get('callbackUrl') as string) || '/my-posts';

  const safeCallbackUrl =
    callbackUrl.startsWith('/') && !callbackUrl.startsWith('//')
      ? callbackUrl
      : '/my-posts';

  try {
    await signIn('credentials', {
      email,
      password,
      redirectTo: safeCallbackUrl,
    });
    return {};
  } catch (error) {
    // Không nuốt exception redirect của Next.js
    if ((error as { digest?: string })?.digest?.startsWith('NEXT_REDIRECT')) {
      throw error;
    }
    return { message: 'Email hoặc mật khẩu không đúng' };
  }
}
