import DashboardCard from '@/app/components/DashboardCard';
import { BarChart3, TrendingUp, MapPin, AlertTriangle } from 'lucide-react';

export default function Statistics() {
  const cityStats = [
    { city: 'Yaoundé', reports: 89, percentage: 36 },
    { city: 'Douala', reports: 76, percentage: 31 },
    { city: 'Bamenda', reports: 34, percentage: 14 },
    { city: 'Garoua', reports: 28, percentage: 11 },
    { city: 'Bafoussam', reports: 20, percentage: 8 },
  ];

  const infractionStats = [
    { type: 'Speeding', count: 62, color: 'bg-accent-red' },
    { type: 'Dangerous Overtaking', count: 45, color: 'bg-accent-yellow' },
    { type: 'Overloading', count: 28, color: 'bg-primary' },
    { type: 'Drunk Driving', count: 15, color: 'bg-accent-red' },
    { type: 'Illegal Parking', count: 6, color: 'bg-primary' },
  ];

  const agencyStats = [
    { agency: 'Finexs', reports: 42 },
    { agency: 'Touristique Express', reports: 38 },
    { agency: 'Musango', reports: 31 },
    { agency: 'Garanty Express', reports: 27 },
    { agency: 'Centrale Voyage', reports: 24 },
  ];

  return (
    <div className="py-10 px-8">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-text-dark mb-2">Statistics</h1>
        <p className="text-text-light">Analyze trends and patterns in road safety data</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <DashboardCard
          title="Total Reports"
          value="247"
          icon={BarChart3}
          color="primary"
        />
        <DashboardCard
          title="This Month"
          value="42"
          icon={TrendingUp}
          color="yellow"
        />
        <DashboardCard
          title="Cities Covered"
          value="12"
          icon={MapPin}
          color="primary"
        />
        <DashboardCard
          title="Active Agencies"
          value="28"
          icon={AlertTriangle}
          color="red"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-8 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
          <h2 className="text-xl font-bold text-text-dark mb-6">Reports by City</h2>
          <div className="space-y-4">
            {cityStats.map((stat) => (
              <div key={stat.city}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-text-dark font-medium">{stat.city}</span>
                  <span className="text-text-dark font-bold">{stat.reports}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-primary h-full rounded-full transition-all duration-500"
                    style={{ width: `${stat.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
          <h2 className="text-xl font-bold text-text-dark mb-6">Infraction Types</h2>
          <div className="space-y-4">
            {infractionStats.map((stat) => (
              <div key={stat.type}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-text-dark font-medium">{stat.type}</span>
                  <span className="text-text-dark font-bold">{stat.count}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                  <div
                    className={`${stat.color} h-full rounded-full transition-all duration-500`}
                    style={{ width: `${(stat.count / 156) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
        <h2 className="text-xl font-bold text-text-dark mb-6">Most Reported Transport Agencies</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead className="border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-sm font-bold text-text-dark">Rank</th>
                <th className="px-4 py-3 text-sm font-bold text-text-dark">Agency Name</th>
                <th className="px-4 py-3 text-sm font-bold text-text-dark">Number of Reports</th>
                <th className="px-4 py-3 text-sm font-bold text-text-dark">Percentage</th>
              </tr>
            </thead>
            <tbody>
              {agencyStats.map((stat, index) => (
                <tr key={stat.agency} className="border-b border-gray-100">
                  <td className="px-4 py-4 text-text-dark font-bold">#{index + 1}</td>
                  <td className="px-4 py-4 text-text-dark font-medium">{stat.agency}</td>
                  <td className="px-4 py-4 text-text-dark">{stat.reports}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden max-w-[200px]">
                        <div
                          className="bg-primary h-full rounded-full"
                          style={{ width: `${(stat.reports / 42) * 100}%` }}
                        />
                      </div>
                      <span className="text-text-light text-sm">
                        {Math.round((stat.reports / 247) * 100)}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 bg-white p-8 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
        <h2 className="text-xl font-bold text-text-dark mb-6">Monthly Trend</h2>
        <div className="h-64 flex items-end justify-between gap-4">
          {[42, 38, 51, 47, 55, 49, 62, 58, 67, 71, 64, 73].map((value, index) => (
            <div key={index} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full bg-primary/20 rounded-t-xl relative" style={{ height: `${(value / 73) * 100}%` }}>
                <div className="absolute inset-0 bg-primary rounded-t-xl" />
              </div>
              <span className="text-xs text-text-light font-medium">
                {['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][index]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
