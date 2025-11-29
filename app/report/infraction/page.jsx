'use client';

import { useState } from 'react';
import FormSection from '@/app/components/FormSection';
import FileUpload from '@/app/components/FileUpload';
import ConfirmModal from '@/app/components/ConfirmModal';
import { AlertTriangle } from 'lucide-react';

const cities = ['Yaoundé', 'Douala', 'Bamenda', 'Garoua', 'Bafoussam', 'Maroua', 'Ngaoundéré', 'Bertoua', 'Ebolowa', 'Buea', 'Limbe', 'Kribi'];
const agencies = ['Finexs', 'Touristique Express', 'Musango', 'Garanty Express', 'Centrale Voyage', 'Amour Mezam', 'General Express', 'Binam Voyage', 'Other/Unknown'];
const vehicleTypes = ['Bus', 'Taxi', 'Motorbike', 'Car', 'Truck'];

export default function ReportInfraction() {
  const [formData, setFormData] = useState({
    subtype: '',
    date: '',
    time: '',
    city: '',
    gps: '',
    road: '',
    licensePlate: '',
    vehicleType: '',
    agency: '',
    routeFrom: '',
    routeTo: '',
    description: '',
    contact: '',
    consent: false,
  });

  const [files, setFiles] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [reportId, setReportId] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = `SR-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}`;
    setReportId(id);
    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="py-14 px-6 md:px-16 bg-bg-light min-h-screen">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white p-8 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)] mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-accent-red/10 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-7 h-7 text-accent-red" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-text-dark">Report Traffic Infraction</h1>
              <p className="text-text-light">Help us identify dangerous driving behaviors</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <FormSection title="Infraction Details">
            <div>
              <label className="block text-sm font-semibold text-text-dark mb-2">Type of Infraction *</label>
              <select
                name="subtype"
                value={formData.subtype}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white placeholder:text-gray-400"
              >
                <option value="">Select infraction type</option>
                <option value="speeding">Speeding</option>
                <option value="drunk_driving">Drunk Driving (Alcohol Use)</option>
                <option value="dangerous_overtaking">Dangerous Overtaking</option>
                <option value="illegal_parking">Illegal Parking / Blocking Traffic</option>
                <option value="overloading">Overloading (Passengers or Goods)</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-text-dark mb-2">Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  max={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white placeholder:text-gray-400"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-text-dark mb-2">Time *</label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white placeholder:text-gray-400"
                />
              </div>
            </div>
          </FormSection>

          <FormSection title="Location">
            <div>
              <label className="block text-sm font-semibold text-text-dark mb-2">City *</label>
              <select
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white placeholder:text-gray-400"
              >
                <option value="">Select city</option>
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-text-dark mb-2">GPS Coordinates (Optional)</label>
              <input
                type="text"
                name="gps"
                value={formData.gps}
                onChange={handleChange}
                placeholder="e.g., 3.8480, 11.5021"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white placeholder:text-gray-400"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-text-dark mb-2">Road / Area *</label>
              <input
                type="text"
                name="road"
                value={formData.road}
                onChange={handleChange}
                required
                placeholder="e.g., Avenue Kennedy, Carrefour Total"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white placeholder:text-gray-400"
              />
            </div>
          </FormSection>

          <FormSection title="Vehicle Information">
            <div>
              <label className="block text-sm font-semibold text-text-dark mb-2">License Plate Number *</label>
              <input
                type="text"
                name="licensePlate"
                value={formData.licensePlate}
                onChange={handleChange}
                required
                placeholder="e.g., CE 1234 AA"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white placeholder:text-gray-400"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-text-dark mb-2">Vehicle Type *</label>
                <select
                  name="vehicleType"
                  value={formData.vehicleType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white placeholder:text-gray-400"
                >
                  <option value="">Select type</option>
                  {vehicleTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-text-dark mb-2">Transport Agency</label>
                <select
                  name="agency"
                  value={formData.agency}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white placeholder:text-gray-400"
                >
                  <option value="">Select agency</option>
                  {agencies.map(agency => (
                    <option key={agency} value={agency}>{agency}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-text-dark mb-2">Route From</label>
                <select
                  name="routeFrom"
                  value={formData.routeFrom}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white placeholder:text-gray-400"
                >
                  <option value="">Select departure city</option>
                  {cities.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-text-dark mb-2">Route To</label>
                <select
                  name="routeTo"
                  value={formData.routeTo}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white placeholder:text-gray-400"
                >
                  <option value="">Select destination city</option>
                  {cities.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>
            </div>
          </FormSection>

          <FormSection title="Additional Information">
            <div>
              <label className="block text-sm font-semibold text-text-dark mb-2">Description of the Situation *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                minLength={40}
                rows={5}
                placeholder="Please provide a detailed description of what happened (minimum 40 characters)"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white placeholder:text-gray-400 resize-none"
              />
              <p className="text-xs text-text-light mt-1">{formData.description.length} / 40 characters minimum</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-text-dark mb-4">Upload Evidence (Photo/Video)</label>
              <FileUpload onChange={setFiles} />
            </div>

            <div>
              <label className="block text-sm font-semibold text-text-dark mb-2">Contact Information (Optional)</label>
              <input
                type="text"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                placeholder="Phone or email (optional)"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white placeholder:text-gray-400"
              />
              <p className="text-xs text-text-light mt-1">Your contact information is optional and will be kept confidential</p>
            </div>

            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                name="consent"
                checked={formData.consent}
                onChange={handleChange}
                required
                className="mt-1 w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary"
              />
              <label className="text-sm text-text-dark">
                I consent to the collection and processing of this information for road safety purposes. I understand that the data will be used to improve road safety in Cameroon. *
              </label>
            </div>
          </FormSection>

          <button
            type="submit"
            className="w-full bg-primary text-white font-bold py-4 rounded-2xl hover:bg-primary-dark transition-all hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] shadow-[0_4px_24px_rgba(0,0,0,0.07)]"
          >
            Submit Report
          </button>
        </form>
      </div>

      <ConfirmModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        reportId={reportId}
      />
    </div>
  );
}
