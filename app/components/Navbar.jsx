'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, AlertTriangle } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white h-20 border-b border-gray shadow-sm">
      <div className="max-w-7xl mx-auto px-6 md:px-16 h-full">
        <div className="flex justify-between items-center h-full">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-text-dark">SaveRide Cameroun</span>
          </Link>

          <div className="hidden md:flex items-center gap-2">
            <Link href="/" className="text-[16px] font-medium text-text-dark px-4 py-2 rounded-lg hover:bg-gray-100 transition-all">
              Home
            </Link>
            <Link href="/report/infraction" className="text-[16px] font-medium text-text-dark px-4 py-2 rounded-lg hover:bg-gray-100 transition-all">
              Report Infraction
            </Link>
            <Link href="/report/accident" className="text-[16px] font-medium text-text-dark px-4 py-2 rounded-lg hover:bg-gray-100 transition-all">
              Report Accident
            </Link>
            <Link href="/admin/login" className="text-[16px] font-medium text-text-dark px-4 py-2 rounded-lg hover:bg-gray-100 transition-all">
              Admin
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-all"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray">
          <div className="px-6 py-4 space-y-2">
            <Link href="/" onClick={() => setIsOpen(false)} className="block text-[16px] font-medium text-text-dark px-4 py-2 rounded-lg hover:bg-gray-100 transition-all">
              Home
            </Link>
            <Link href="/report/infraction" onClick={() => setIsOpen(false)} className="block text-[16px] font-medium text-text-dark px-4 py-2 rounded-lg hover:bg-gray-100 transition-all">
              Report Infraction
            </Link>
            <Link href="/report/accident" onClick={() => setIsOpen(false)} className="block text-[16px] font-medium text-text-dark px-4 py-2 rounded-lg hover:bg-gray-100 transition-all">
              Report Accident
            </Link>
            <Link href="/admin/login" onClick={() => setIsOpen(false)} className="block text-[16px] font-medium text-text-dark px-4 py-2 rounded-lg hover:bg-gray-100 transition-all">
              Admin
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
