import Link from 'next/link';
import { AlertTriangle, MapPin, Calendar } from 'lucide-react';

export default function ReportCard({ report }) {
  const typeColors = {
    infraction: 'bg-accent-red/10 text-accent-red',
    accident: 'bg-accent-yellow/10 text-accent-yellow'
  };

  const statusColors = {
    pending: 'bg-gray-100 text-text-light',
    validated: 'bg-primary/10 text-primary',
    rejected: 'bg-accent-red/10 text-accent-red'
  };

  return (
    <Link href={`/admin/reports/${report.id}`}>
      <div className="bg-white p-6 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all cursor-pointer">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${typeColors[report.type]}`}>
              {report.type}
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[report.status]}`}>
              {report.status}
            </span>
          </div>
          <span className="text-xs text-text-light font-mono">{report.id}</span>
        </div>

        <h3 className="font-bold text-text-dark mb-2">{report.title}</h3>

        <div className="space-y-2 text-sm text-text-light">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>{report.city}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{report.date}</span>
          </div>
          {report.agency && (
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              <span>{report.agency}</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
