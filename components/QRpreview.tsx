import React, { useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Download, Copy, Check } from 'lucide-react';
import { QRData, QRStyle } from '../types';

interface QRPreviewProps {
  data: QRData;
  style: QRStyle;
  onSaveHistory: () => void;
}

const QRPreview: React.FC<QRPreviewProps> = ({ data, style, onSaveHistory }) => {
  const [copied, setCopied] = React.useState(false);
  const qrRef = useRef<HTMLDivElement>(null);

  const handleDownload = () => {
    const canvas = qrRef.current?.querySelector('canvas');
    if (canvas) {
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = url;
      link.download = `qrcode-${data.type}-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      onSaveHistory();
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(data.value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    onSaveHistory();
  };

  const isValid = data.value.trim().length > 0;

  return (
    <div className="flex flex-col h-full">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex-1 flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-50 opacity-50 pattern-grid-lg"></div>
        
        <div className="relative z-10 bg-white p-4 rounded-xl shadow-lg transition-transform duration-300 hover:scale-105" ref={qrRef}>
          {isValid ? (
            <QRCodeCanvas
              value={data.value}
              size={style.size}
              fgColor={style.fgColor}
              bgColor={style.bgColor}
              level="H"
              includeMargin={true}
            />
          ) : (
            <div 
              className="flex items-center justify-center bg-slate-100 text-slate-400 rounded-lg"
              style={{ width: style.size, height: style.size }}
            >
              <span className="text-sm">Enter content to generate</span>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-4">
        <button
          onClick={handleCopy}
          disabled={!isValid}
          className="flex items-center justify-center gap-2 py-3 px-4 bg-white border border-slate-200 text-slate-700 font-medium rounded-xl hover:bg-slate-50 focus:ring-4 focus:ring-slate-100 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
          {copied ? 'Copied' : 'Copy Text'}
        </button>

        <button
          onClick={handleDownload}
          disabled={!isValid}
          className="flex items-center justify-center gap-2 py-3 px-4 bg-brand-600 text-white font-medium rounded-xl hover:bg-brand-700 focus:ring-4 focus:ring-brand-100 transition-all shadow-md shadow-brand-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
        >
          <Download size={18} />
          Download PNG
        </button>
      </div>
    </div>
  );
};

export default QRPreview;
