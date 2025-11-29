import DashboardCard from '@/app/components/DashboardCard';
import ReportCard from '@/app/components/ReportCard';
import { FileText, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

const mockReports = [
  {
    id: 'SR-2025-000145',
    type: 'infraction',
    status: 'pending',
    title: 'Speeding on Avenue Kennedy',
    city: 'Yaoundé',
    date: '2025-11-28',
    agency: 'Finexs'
  },
  {
    id: 'SR-2025-000144',
    type: 'accident',
    status: 'validated',
    title: 'Collision at Carrefour Total',
    city: 'Douala',
    date: '2025-11-27',
    agency: 'Touristique Express'
  },
  {
    id: 'SR-2025-000143',
    type: 'infraction',
    status: 'pending',
    title: 'Dangerous Overtaking',
    city: 'Bamenda',
    date: '2025-11-27',
    agency: 'Musango'
  }
];

export default function AdminDashboard() {
  return (
    <div className="py-10 px-8">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-text-dark mb-2">Dashboard</h1>
        <p className="text-text-light">Overview of reports and statistics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <DashboardCard
          title="Total Reports"
          value="247"
          icon={FileText}
          color="primary"
        />
        <DashboardCard
          title="Pending Review"
          value="42"
          icon={Clock}
          color="yellow"
        />
        <DashboardCard
          title="Validated"
          value="189"
          icon={CheckCircle}
          color="primary"
        />
        <DashboardCard
          title="Infractions"
          value="156"
          icon={AlertTriangle}
          color="red"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-text-dark">Recent Reports</h2>
          <a href="/admin/reports" className="text-primary font-semibold hover:text-primary-dark transition-all">
            View All
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {mockReports.map((report) => (
            <ReportCard key={report.id} report={report} />
          ))}
        </div>
      </div>
    </div>
  );
}
