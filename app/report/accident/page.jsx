'use client';

import { useState } from 'react';
import FormSection from '@/app/components/FormSection';
import FileUpload from '@/app/components/FileUpload';
import ConfirmModal from '@/app/components/ConfirmModal';
import { AlertTriangle, Plus, X } from 'lucide-react';

const cities = ['Yaoundé', 'Douala', 'Bamenda', 'Garoua', 'Bafoussam', 'Maroua', 'Ngaoundéré', 'Bertoua', 'Ebolowa', 'Buea', 'Limbe', 'Kribi'];
const agencies = ['Finexs', 'Touristique Express', 'Musango', 'Garanty Express', 'Centrale Voyage', 'Amour Mezam', 'General Express', 'Binam Voyage', 'Other/Unknown'];
const vehicleTypes = ['Bus', 'Taxi', 'Motorbike', 'Car', 'Truck'];

export default function ReportAccident() {
  const [formData, setFormData] = useState({
    severity: '',
    cause: '',
    date: '',
    time: '',
    city: '',
    gps: '',
    road: '',
    injured: '',
    fatalities: '',
    description: '',
    contact: '',
    consent: false,
  });

  const [vehicles, setVehicles] = useState([
    { licensePlate: '', vehicleType: '', agency: '', routeFrom: '', routeTo: '' }
  ]);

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

  const handleVehicleChange = (index, field, value) => {
    const updated = [...vehicles];
    updated[index][field] = value;
    setVehicles(updated);
  };

  const addVehicle = () => {
    setVehicles([...vehicles, { licensePlate: '', vehicleType: '', agency: '', routeFrom: '', routeTo: '' }]);
  };

  const removeVehicle = (index) => {
    if (vehicles.length > 1) {
      setVehicles(vehicles.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="py-14 px-6 md:px-16 bg-bg-light min-h-screen">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white p-8 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)] mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-accent-yellow/20 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-7 h-7 text-accent-yellow" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-text-dark">Report Accident</h1>
              <p className="text-text-light">Help us track and prevent road accidents</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <FormSection title="Accident Details">
            <div>
              <label className="block text-sm font-semibold text-text-dark mb-3">Severity Level *</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { value: 'minor', label: 'Minor', color: 'bg-primary/10 border-primary text-primary hover:bg-primary/20' },
                  { value: 'serious', label: 'Serious', color: 'bg-accent-yellow/10 border-accent-yellow text-accent-yellow hover:bg-accent-yellow/20' },
                  { value: 'fatal', label: 'Fatal', color: 'bg-accent-red/10 border-accent-red text-accent-red hover:bg-accent-red/20' }
                ].map(severity => (
                  <button
                    key={severity.value}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, severity: severity.value }))}
                    className={`p-4 rounded-xl border-2 font-semibold transition-all ${
                      formData.severity === severity.value
                        ? severity.color + ' ring-2 ring-offset-2'
                        : 'border-gray-300 text-text-dark hover:bg-gray-50'
                    }`}
                  >
                    {severity.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-text-dark mb-2">Probable Cause *</label>
              <select
                name="cause"
                value={formData.cause}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white placeholder:text-gray-400"
              >
                <option value="">Select probable cause</option>
                <option value="speeding">Speeding</option>
                <option value="overtaking">Dangerous Overtaking</option>
                <option value="alcohol">Alcohol / Drug Use</option>
                <option value="mechanical">Mechanical Failure</option>
                <option value="road_condition">Poor Road Condition</option>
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
              <label className="block text-sm font-semibold text-text-dark mb-2">Road / Intersection *</label>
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

          <FormSection title="Vehicles Involved">
            {vehicles.map((vehicle, index) => (
              <div key={index} className="p-6 bg-gray-50 rounded-xl space-y-4 relative">
                {vehicles.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeVehicle(index)}
                    className="absolute top-3 right-3 p-1 rounded-lg hover:bg-gray-200 transition-all"
                  >
                    <X className="w-5 h-5 text-text-light" />
                  </button>
                )}
                <h3 className="font-bold text-text-dark">Vehicle {index + 1}</h3>

                <div>
                  <label className="block text-sm font-semibold text-text-dark mb-2">License Plate</label>
                  <input
                    type="text"
                    value={vehicle.licensePlate}
                    onChange={(e) => handleVehicleChange(index, 'licensePlate', e.target.value)}
                    placeholder="e.g., CE 1234 AA"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white placeholder:text-gray-400"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-text-dark mb-2">Vehicle Type</label>
                    <select
                      value={vehicle.vehicleType}
                      onChange={(e) => handleVehicleChange(index, 'vehicleType', e.target.value)}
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
                      value={vehicle.agency}
                      onChange={(e) => handleVehicleChange(index, 'agency', e.target.value)}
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
                      value={vehicle.routeFrom}
                      onChange={(e) => handleVehicleChange(index, 'routeFrom', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white placeholder:text-gray-400"
                    >
                      <option value="">Select departure</option>
                      {cities.map(city => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-text-dark mb-2">Route To</label>
                    <select
                      value={vehicle.routeTo}
                      onChange={(e) => handleVehicleChange(index, 'routeTo', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white placeholder:text-gray-400"
                    >
                      <option value="">Select destination</option>
                      {cities.map(city => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addVehicle}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed border-gray-300 text-text-dark font-medium hover:border-primary hover:text-primary hover:bg-primary/5 transition-all"
            >
              <Plus className="w-5 h-5" />
              Add Another Vehicle
            </button>
          </FormSection>

          <FormSection title="Victims (Optional)">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-text-dark mb-2">Number of Injured</label>
                <input
                  type="number"
                  name="injured"
                  value={formData.injured}
                  onChange={handleChange}
                  min="0"
                  placeholder="0"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white placeholder:text-gray-400"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-text-dark mb-2">Number of Fatalities</label>
                <input
                  type="number"
                  name="fatalities"
                  value={formData.fatalities}
                  onChange={handleChange}
                  min="0"
                  placeholder="0"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary-dark transition-all duration-200 bg-white placeholder:text-gray-400"
                />
              </div>
            </div>
          </FormSection>

          <FormSection title="Additional Information">
            <div>
              <label className="block text-sm font-semibold text-text-dark mb-2">Description of the Accident *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                minLength={40}
                rows={5}
                placeholder="Please provide a detailed description of the accident (minimum 40 characters)"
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
            className="w-full bg-accent-yellow text-text-dark font-bold py-4 rounded-2xl hover:bg-yellow-500 transition-all hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] shadow-[0_4px_24px_rgba(0,0,0,0.07)]"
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
