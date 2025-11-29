'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shield } from 'lucide-react';

export default function AdminLogin() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    router.push('/admin/dashboard');
  };

  return (
    <div className="min-h-screen bg-bg-light flex items-center justify-center py-14 px-6">
      <div className="max-w-md w-full mx-auto mt-24 p-10 bg-white rounded-2xl shadow-lg space-y-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Shield className="w-9 h-9 text-primary" />
          </div>
          <h1 className="text-3xl font-extrabold text-text-dark mb-2">Admin Login</h1>
          <p className="text-text-light">Access the SaveRide Cameroun admin panel</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-text-dark mb-2">Email Address</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              placeholder="admin@saveride.cm"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white placeholder:text-gray-400"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-text-dark mb-2">Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
              placeholder="Enter your password"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white placeholder:text-gray-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-white font-bold py-4 rounded-2xl hover:bg-primary-dark transition-all hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] shadow-[0_4px_24px_rgba(0,0,0,0.07)]"
          >
            Login
          </button>
        </form>

        <p className="text-xs text-center text-text-light">
          This area is restricted to authorized personnel only
        </p>
      </div>
    </div>
  );
}
