'use client';

import { useState } from 'react';
import { MapPin, Calendar, Clock, User, Car, FileText, AlertTriangle, CheckCircle, XCircle, Image as ImageIcon } from 'lucide-react';

export default function ReportDetail({ params }) {
  const [status, setStatus] = useState('pending');
  const [notes, setNotes] = useState('');

  const mockReport = {
    id: params.id || 'SR-2025-000145',
    type: 'Infraction',
    subtype: 'Speeding',
    status: 'Pending',
    date: '2025-11-28',
    time: '14:30',
    city: 'Yaoundé',
    road: 'Avenue Kennedy',
    gps: '3.8480, 11.5021',
    licensePlate: 'CE 1234 AA',
    vehicleType: 'Bus',
    agency: 'Finexs',
    routeFrom: 'Yaoundé',
    routeTo: 'Douala',
    description: 'The bus was driving at excessive speed, overtaking dangerously on Avenue Kennedy near the Total station. Multiple passengers were visibly concerned. The driver ignored traffic signals and was weaving between lanes.',
    contact: '+237 6XX XXX XXX',
    submittedAt: '2025-11-28 14:35',
    media: ['photo1.jpg', 'video1.mp4']
  };

  const handleValidate = () => {
    alert('Report validated successfully!');
  };

  const handleReject = () => {
    alert('Report rejected.');
  };

  return (
    <div className="py-10 px-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl font-extrabold text-text-dark">Report Details</h1>
          <span className={`px-4 py-2 rounded-xl text-sm font-bold ${
            mockReport.status === 'Pending' ? 'bg-gray-100 text-text-light' :
            mockReport.status === 'Validated' ? 'bg-primary/10 text-primary' :
            'bg-accent-red/10 text-accent-red'
          }`}>
            {mockReport.status}
          </span>
        </div>
        <p className="text-text-light font-mono">{mockReport.id}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
            <h2 className="text-xl font-bold text-text-dark mb-6">Incident Information</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-semibold text-text-light mb-1">Report Type</p>
                <p className="text-text-dark font-medium">{mockReport.type}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-text-light mb-1">Subtype</p>
                <p className="text-text-dark font-medium">{mockReport.subtype}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-text-light mb-1">Date</p>
                <div className="flex items-center gap-2 text-text-dark">
                  <Calendar className="w-4 h-4" />
                  <span>{mockReport.date}</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-text-light mb-1">Time</p>
                <div className="flex items-center gap-2 text-text-dark">
                  <Clock className="w-4 h-4" />
                  <span>{mockReport.time}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
            <h2 className="text-xl font-bold text-text-dark mb-6">Location</h2>

            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-text-light mb-1">City</p>
                <div className="flex items-center gap-2 text-text-dark">
                  <MapPin className="w-4 h-4" />
                  <span>{mockReport.city}</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-text-light mb-1">Road / Area</p>
                <p className="text-text-dark">{mockReport.road}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-text-light mb-1">GPS Coordinates</p>
                <p className="text-text-dark font-mono">{mockReport.gps}</p>
              </div>

              <div className="mt-4 h-64 bg-gray-100 rounded-xl flex items-center justify-center">
                <p className="text-text-light">Map placeholder - GPS: {mockReport.gps}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
            <h2 className="text-xl font-bold text-text-dark mb-6">Vehicle Information</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-semibold text-text-light mb-1">License Plate</p>
                <p className="text-text-dark font-mono font-bold text-lg">{mockReport.licensePlate}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-text-light mb-1">Vehicle Type</p>
                <div className="flex items-center gap-2 text-text-dark">
                  <Car className="w-4 h-4" />
                  <span>{mockReport.vehicleType}</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-text-light mb-1">Transport Agency</p>
                <p className="text-text-dark font-medium">{mockReport.agency}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-text-light mb-1">Route</p>
                <p className="text-text-dark">{mockReport.routeFrom} → {mockReport.routeTo}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
            <h2 className="text-xl font-bold text-text-dark mb-6">Description</h2>
            <p className="text-text-dark leading-relaxed">{mockReport.description}</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
            <h2 className="text-xl font-bold text-text-dark mb-6">Media Evidence</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {mockReport.media.map((file, index) => (
                <div key={index} className="aspect-square bg-gray-100 rounded-xl flex items-center justify-center">
                  <ImageIcon className="w-12 h-12 text-text-light" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
            <h2 className="text-lg font-bold text-text-dark mb-4">Submission Details</h2>

            <div className="space-y-3 text-sm">
              <div>
                <p className="text-text-light mb-1">Submitted At</p>
                <p className="text-text-dark font-medium">{mockReport.submittedAt}</p>
              </div>
              <div>
                <p className="text-text-light mb-1">Contact</p>
                <p className="text-text-dark font-medium">{mockReport.contact}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
            <h2 className="text-lg font-bold text-text-dark mb-4">Moderation</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-text-dark mb-2">Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white"
                >
                  <option value="pending">Pending</option>
                  <option value="validated">Validated</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-dark mb-2">Moderator Notes</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={4}
                  placeholder="Add internal notes..."
                  className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white resize-none"
                />
              </div>

              <div className="space-y-2">
                <button
                  onClick={handleValidate}
                  className="w-full flex items-center justify-center gap-2 bg-primary text-white font-bold py-3 rounded-xl hover:bg-primary-dark transition-all"
                >
                  <CheckCircle className="w-5 h-5" />
                  Validate Report
                </button>
                <button
                  onClick={handleReject}
                  className="w-full flex items-center justify-center gap-2 bg-accent-red text-white font-bold py-3 rounded-xl hover:bg-red-600 transition-all"
                >
                  <XCircle className="w-5 h-5" />
                  Reject Report
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
