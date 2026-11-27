import type { ReactNode } from 'react';

export default function MemberLayout({ children }: { children: ReactNode }) {
  return <div className="member-layout">{children}</div>;
}
