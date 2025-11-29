import Link from 'next/link';
import { AlertTriangle, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark text-white py-10">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">SaveRide Cameroun</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              A citizen-led initiative to improve road safety in Cameroon through participative reporting and data-driven advocacy.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link href="/" className="block text-gray-300 hover:text-white transition">
                Home
              </Link>
              <Link href="/report/infraction" className="block text-gray-300 hover:text-white transition">
                Report Infraction
              </Link>
              <Link href="/report/accident" className="block text-gray-300 hover:text-white transition">
                Report Accident
              </Link>
              <Link href="/terms" className="block text-gray-300 hover:text-white transition">
                Terms of Use
              </Link>
              <Link href="/privacy" className="block text-gray-300 hover:text-white transition">
                Privacy Policy
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-300">
                <Mail className="w-5 h-5" />
                <span className="text-sm">contact@saveride.cm</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Phone className="w-5 h-5" />
                <span className="text-sm">+237 6XX XXX XXX</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-700 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} SaveRide Cameroun. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
