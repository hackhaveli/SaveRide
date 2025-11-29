'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Filter, Download } from 'lucide-react';

const mockReports = [
  { id: 'SR-2025-000145', type: 'Infraction', subtype: 'Speeding', city: 'Yaoundé', date: '2025-11-28', agency: 'Finexs', status: 'Pending', plate: 'CE 1234 AA' },
  { id: 'SR-2025-000144', type: 'Accident', subtype: 'Collision', city: 'Douala', date: '2025-11-27', agency: 'Touristique Express', status: 'Validated', plate: 'LT 5678 BB' },
  { id: 'SR-2025-000143', type: 'Infraction', subtype: 'Overtaking', city: 'Bamenda', date: '2025-11-27', agency: 'Musango', status: 'Pending', plate: 'NW 9012 CC' },
  { id: 'SR-2025-000142', type: 'Accident', subtype: 'Fatal', city: 'Garoua', date: '2025-11-26', agency: 'Garanty Express', status: 'Validated', plate: 'EN 3456 DD' },
  { id: 'SR-2025-000141', type: 'Infraction', subtype: 'Drunk Driving', city: 'Yaoundé', date: '2025-11-26', agency: 'Finexs', status: 'Rejected', plate: 'CE 7890 EE' },
  { id: 'SR-2025-000140', type: 'Infraction', subtype: 'Overloading', city: 'Douala', date: '2025-11-25', agency: 'Centrale Voyage', status: 'Pending', plate: 'LT 2345 FF' },
  { id: 'SR-2025-000139', type: 'Accident', subtype: 'Serious', city: 'Bafoussam', date: '2025-11-25', agency: 'Amour Mezam', status: 'Validated', plate: 'OU 6789 GG' },
  { id: 'SR-2025-000138', type: 'Infraction', subtype: 'Illegal Parking', city: 'Limbe', date: '2025-11-24', agency: 'Unknown', status: 'Pending', plate: 'SW 0123 HH' },
];

export default function ReportsList() {
  const [filters, setFilters] = useState({
    search: '',
    type: '',
    status: '',
    city: '',
    dateFrom: '',
    dateTo: ''
  });

  const handleExport = () => {
    alert('CSV export functionality - placeholder');
  };

  return (
    <div className="py-10 px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-text-dark mb-2">Reports Management</h1>
        <p className="text-text-light">Review, filter, and export reports</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)] mb-6">
        <div className="flex items-center gap-4 mb-4">
          <Search className="w-5 h-5 text-text-light" />
          <input
            type="text"
            placeholder="Search by Report ID, License Plate, or Agency..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="flex-1 px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white placeholder:text-gray-400"
          />
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-6 py-2 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark transition-all"
          >
            <Download className="w-5 h-5" />
            Export CSV
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <select
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            className="px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white"
          >
            <option value="">All Types</option>
            <option value="infraction">Infraction</option>
            <option value="accident">Accident</option>
          </select>

          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="validated">Validated</option>
            <option value="rejected">Rejected</option>
          </select>

          <select
            value={filters.city}
            onChange={(e) => setFilters({ ...filters, city: e.target.value })}
            className="px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white"
          >
            <option value="">All Cities</option>
            <option value="yaoundé">Yaoundé</option>
            <option value="douala">Douala</option>
            <option value="bamenda">Bamenda</option>
            <option value="garoua">Garoua</option>
          </select>

          <input
            type="date"
            value={filters.dateFrom}
            onChange={(e) => setFilters({ ...filters, dateFrom: e.target.value })}
            placeholder="Date From"
            className="px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-sm font-bold text-text-dark">Report ID</th>
                <th className="px-6 py-4 text-sm font-bold text-text-dark">Type</th>
                <th className="px-6 py-4 text-sm font-bold text-text-dark">Subtype</th>
                <th className="px-6 py-4 text-sm font-bold text-text-dark">City</th>
                <th className="px-6 py-4 text-sm font-bold text-text-dark">Date</th>
                <th className="px-6 py-4 text-sm font-bold text-text-dark">Agency</th>
                <th className="px-6 py-4 text-sm font-bold text-text-dark">License Plate</th>
                <th className="px-6 py-4 text-sm font-bold text-text-dark">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockReports.map((report) => (
                <tr
                  key={report.id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-all cursor-pointer"
                  onClick={() => window.location.href = `/admin/reports/${report.id}`}
                >
                  <td className="px-6 py-4 text-sm font-mono text-primary font-semibold">{report.id}</td>
                  <td className="px-6 py-4 text-sm text-text-dark">{report.type}</td>
                  <td className="px-6 py-4 text-sm text-text-dark">{report.subtype}</td>
                  <td className="px-6 py-4 text-sm text-text-dark">{report.city}</td>
                  <td className="px-6 py-4 text-sm text-text-light">{report.date}</td>
                  <td className="px-6 py-4 text-sm text-text-dark">{report.agency}</td>
                  <td className="px-6 py-4 text-sm font-mono text-text-dark">{report.plate}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      report.status === 'Pending' ? 'bg-gray-100 text-text-light' :
                      report.status === 'Validated' ? 'bg-primary/10 text-primary' :
                      'bg-accent-red/10 text-accent-red'
                    }`}>
                      {report.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <p className="text-sm text-text-light">Showing 8 of 247 reports</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-xl border border-gray-300 text-text-dark hover:bg-gray-50 transition-all font-medium">
              Previous
            </button>
            <button className="px-4 py-2 rounded-xl bg-primary text-white hover:bg-primary-dark transition-all font-medium">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
