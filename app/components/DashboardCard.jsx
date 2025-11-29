export default function DashboardCard({ title, value, icon: Icon, color = 'primary' }) {
  const colorClasses = {
    primary: 'text-primary bg-primary/10',
    yellow: 'text-accent-yellow bg-accent-yellow/10',
    red: 'text-accent-red bg-accent-red/10',
    dark: 'text-text-dark bg-gray-100'
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-text-light">{title}</p>
        {Icon && (
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorClasses[color]}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
      <p className="text-3xl font-bold text-text-dark">{value}</p>
    </div>
  );
}
