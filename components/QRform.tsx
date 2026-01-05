import React from 'react';
import { Link, Type, Phone, Mail } from 'lucide-react';
import { QRData, QRType } from '../types';

interface QRFormProps {
  data: QRData;
  onChange: (data: QRData) => void;
}

const QRForm: React.FC<QRFormProps> = ({ data, onChange }) => {
  const tabs: { id: QRType; icon: React.ReactNode; label: string }[] = [
    { id: 'url', icon: <Link size={18} />, label: 'URL' },
    { id: 'text', icon: <Type size={18} />, label: 'Text' },
    { id: 'email', icon: <Mail size={18} />, label: 'Email' },
    { id: 'phone', icon: <Phone size={18} />, label: 'Phone' },
  ];

  const handleChange = (value: string) => {
    onChange({ ...data, value });
  };

  const handleTypeChange = (type: QRType) => {
    // Reset value if switching types to avoid confusing UX, or keep it if desired. 
    // Here we keep it simple but maybe clear it if it doesn't make sense.
    let newValue = data.value;
    if (type === 'phone' && isNaN(Number(data.value))) newValue = '';
    onChange({ type, value: newValue });
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <h2 className="text-lg font-semibold text-slate-800 mb-4">Content</h2>
      
      {/* Tabs */}
      <div className="flex bg-slate-100 p-1 rounded-lg mb-6 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTypeChange(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-md text-sm font-medium transition-all duration-200 whitespace-nowrap ${
              data.type === tab.id
                ? 'bg-white text-brand-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Input Fields */}
      <div className="space-y-4">
        {data.type === 'url' && (
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Website URL</label>
            <input
              type="url"
              placeholder="https://example.com"
              value={data.value}
              onChange={(e) => handleChange(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
            />
          </div>
        )}

        {data.type === 'text' && (
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Plain Text</label>
            <textarea
              rows={4}
              placeholder="Enter your text here..."
              value={data.value}
              onChange={(e) => handleChange(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all resize-none"
            />
          </div>
        )}

        {data.type === 'email' && (
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
            <input
              type="email"
              placeholder="user@example.com"
              value={data.value}
              onChange={(e) => handleChange(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
            />
          </div>
        )}

        {data.type === 'phone' && (
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
            <input
              type="tel"
              placeholder="+1 234 567 8900"
              value={data.value}
              onChange={(e) => handleChange(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default QRForm;
