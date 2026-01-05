import React, { useState, useEffect } from 'react';
import { QrCode } from 'lucide-react';
import QRForm from './components/QRForm';
import QRPreview from './components/QRPreview';
import Controls from './components/Controls';
import History from './components/History';
import { QRData, QRStyle, HistoryItem } from './types';

export function App() {
  // State
  const [data, setData] = useState<QRData>({
    type: 'url',
    value: 'https://example.com',
  });

  const [style, setStyle] = useState<QRStyle>({
    size: 256,
    fgColor: '#000000',
    bgColor: '#ffffff',
  });

  const [history, setHistory] = useState<HistoryItem[]>(() => {
    const saved = localStorage.getItem('qr_history');
    return saved ? JSON.parse(saved) : [];
  });

  // Effects
  useEffect(() => {
    localStorage.setItem('qr_history', JSON.stringify(history));
  }, [history]);

  // Handlers
  const handleAddToHistory = () => {
    if (!data.value.trim()) return;

    setHistory((prev) => {
      // Avoid duplicates at the top
      if (prev.length > 0 && prev[0].value === data.value && prev[0].type === data.type) {
        return prev;
      }

      const newItem: HistoryItem = {
        ...data,
        id: crypto.randomUUID(),
        timestamp: Date.now(),
      };

      const newHistory = [newItem, ...prev].slice(0, 20); // Keep last 20
      return newHistory;
    });
  };

  const handleClearHistory = () => {
    if (confirm('Are you sure you want to clear your history?')) {
      setHistory([]);
    }
  };

  const handleDeleteHistoryItem = (id: string) => {
    setHistory((prev) => prev.filter(item => item.id !== id));
  };

  const handleSelectHistoryItem = (item: HistoryItem) => {
    setData({ type: item.type, value: item.value });
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-brand-600 p-2 rounded-lg text-white">
              <QrCode size={24} />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-700 to-brand-500">
              QR Gen Pro
            </h1>
          </div>
          <div className="text-sm text-slate-500 hidden sm:block">
            Create. Customize. Download.
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Input & Controls */}
          <div className="lg:col-span-7 space-y-6">
            <QRForm data={data} onChange={setData} />
            <Controls style={style} onChange={setStyle} />
          </div>

          {/* Right Column: Preview & History */}
          <div className="lg:col-span-5 space-y-6">
            <div className="sticky top-24">
              <QRPreview 
                data={data} 
                style={style} 
                onSaveHistory={handleAddToHistory}
              />
              <History 
                history={history} 
                onSelect={handleSelectHistoryItem} 
                onClear={handleClearHistory}
                onDelete={handleDeleteHistoryItem}
              />
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}