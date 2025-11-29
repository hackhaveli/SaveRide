'use client';

import { CheckCircle, X } from 'lucide-react';

export default function ConfirmModal({ isOpen, onClose, reportId }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-primary" />
          </div>
          <h3 className="text-2xl font-bold text-text-dark mb-2">Report Submitted!</h3>
          <p className="text-text-light mb-6">
            Your report has been successfully submitted and will be reviewed by our team.
          </p>

          <div className="bg-gray-100 rounded-xl p-4 mb-6">
            <p className="text-sm text-text-light mb-1">Your Report ID</p>
            <p className="text-xl font-bold text-primary">{reportId}</p>
          </div>

          <p className="text-sm text-text-light mb-6">
            Please save this ID for future reference. You can use it to track your report status.
          </p>

          <button
            onClick={onClose}
            className="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-primary-dark transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
