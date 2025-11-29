'use client';

import { usePathname } from 'next/navigation';
import Sidebar from '../components/Sidebar';

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/admin/login';

  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="flex">
      <Sidebar />
      <div className="ml-64 flex-1 min-h-screen bg-bg-light">
        {children}
      </div>
    </div>
  );
}
