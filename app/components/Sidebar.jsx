'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FileText, BarChart3, LogOut } from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { href: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/admin/reports', icon: FileText, label: 'Reports' },
    { href: '/admin/stats', icon: BarChart3, label: 'Statistics' },
  ];

  return (
    <aside className="fixed left-0 top-20 h-[calc(100vh-5rem)] w-64 bg-dark text-white p-6 space-y-2">
      <div className="mb-8">
        <h2 className="text-lg font-bold px-6">Admin Panel</h2>
      </div>

      {links.map((link) => {
        const Icon = link.icon;
        const isActive = pathname === link.href || pathname.startsWith(link.href + '/');

        return (
          <Link
            key={link.href}
            href={link.href}
            className={`w-full flex items-center gap-3 px-6 py-3 rounded-xl transition-all ${
              isActive
                ? 'bg-primary text-white'
                : 'hover:bg-primary-dark text-gray-300 hover:text-white'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="font-medium">{link.label}</span>
          </Link>
        );
      })}

      <Link
        href="/"
        className="w-full flex items-center gap-3 px-6 py-3 rounded-xl hover:bg-accent-red text-gray-300 hover:text-white transition-all mt-8"
      >
        <LogOut className="w-5 h-5" />
        <span className="font-medium">Logout</span>
      </Link>
    </aside>
  );
}
