import React from 'react';
import { Settings } from 'lucide-react';
import { QRStyle } from '../types';

interface ControlsProps {
  style: QRStyle;
  onChange: (style: QRStyle) => void;
}

const Controls: React.FC<ControlsProps> = ({ style, onChange }) => {
  const handleChange = (key: keyof QRStyle, value: string | number) => {
    onChange({ ...style, [key]: value });
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-full">
      <div className="flex items-center gap-2 mb-4">
        <Settings className="text-slate-400" size={20} />
        <h2 className="text-lg font-semibold text-slate-800">Customization</h2>
      </div>

      <div className="space-y-6">
        {/* Size Slider */}
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-slate-600 font-medium">Size</span>
            <span className="text-slate-400">{style.size}px</span>
          </div>
          <input
            type="range"
            min="128"
            max="512"
            step="8"
            value={style.size}
            onChange={(e) => handleChange('size', Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
          />
        </div>

        {/* Color Pickers */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">Foreground</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={style.fgColor}
                onChange={(e) => handleChange('fgColor', e.target.value)}
                className="w-10 h-10 rounded-lg cursor-pointer border-0 p-0 bg-transparent"
              />
              <span className="text-xs text-slate-400 uppercase font-mono">{style.fgColor}</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">Background</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={style.bgColor}
                onChange={(e) => handleChange('bgColor', e.target.value)}
                className="w-10 h-10 rounded-lg cursor-pointer border-0 p-0 bg-transparent"
              />
              <span className="text-xs text-slate-400 uppercase font-mono">{style.bgColor}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Controls;
