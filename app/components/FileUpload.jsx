'use client';

import { useState } from 'react';
import { Upload, X, Image as ImageIcon, Video } from 'lucide-react';

export default function FileUpload({ onChange }) {
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files).slice(0, 2 - files.length);
    addFiles(droppedFiles);
  };

  const handleFileInput = (e) => {
    const selectedFiles = Array.from(e.target.files).slice(0, 2 - files.length);
    addFiles(selectedFiles);
  };

  const addFiles = (newFiles) => {
    const validFiles = newFiles.filter(
      (file) => (file.type.startsWith('image/') || file.type.startsWith('video/')) && file.size <= 25 * 1024 * 1024
    );
    const updatedFiles = [...files, ...validFiles].slice(0, 2);
    setFiles(updatedFiles);
    if (onChange) onChange(updatedFiles);
  };

  const removeFile = (index) => {
    const updatedFiles = files.filter((_, i) => i !== index);
    setFiles(updatedFiles);
    if (onChange) onChange(updatedFiles);
  };

  return (
    <div className="space-y-4">
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-2xl py-10 text-center transition-all ${
          isDragging ? 'border-primary bg-primary/5' : 'border-gray-300'
        } ${files.length >= 2 ? 'opacity-50 pointer-events-none' : 'hover:border-primary'}`}
      >
        <Upload className="w-12 h-12 text-text-light mx-auto mb-4" />
        <p className="text-text-dark font-medium mb-2">
          Drop files here or click to upload
        </p>
        <p className="text-sm text-text-light mb-4">
          Up to 2 photos or videos (max 25MB each)
        </p>
        <label className="inline-block bg-primary text-white px-6 py-2 rounded-xl font-medium cursor-pointer hover:bg-primary-dark transition-all">
          Select Files
          <input
            type="file"
            multiple
            accept="image/*,video/*"
            onChange={handleFileInput}
            className="hidden"
            disabled={files.length >= 2}
          />
        </label>
      </div>

      {files.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {files.map((file, index) => (
            <div key={index} className="relative bg-gray-100 rounded-xl p-4 flex items-center gap-3">
              {file.type.startsWith('image/') ? (
                <ImageIcon className="w-8 h-8 text-primary" />
              ) : (
                <Video className="w-8 h-8 text-primary" />
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-text-dark truncate">{file.name}</p>
                <p className="text-xs text-text-light">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
              <button
                onClick={() => removeFile(index)}
                className="p-1 rounded-lg hover:bg-gray-200 transition-all"
              >
                <X className="w-5 h-5 text-text-light" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
