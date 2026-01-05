import React from 'react';
import { History as HistoryIcon, Trash2, ArrowRight } from 'lucide-react';
import { HistoryItem } from '../types';

interface HistoryProps {
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onClear: () => void;
  onDelete: (id: string) => void;
}

const History: React.FC<HistoryProps> = ({ history, onSelect, onClear, onDelete }) => {
  if (history.length === 0) return null;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mt-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-slate-800">
          <HistoryIcon size={20} className="text-slate-400" />
          <h2 className="text-lg font-semibold">History</h2>
        </div>
        <button
          onClick={onClear}
          className="text-xs font-medium text-red-500 hover:text-red-600 hover:bg-red-50 px-2 py-1 rounded transition-colors"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
        {history.map((item) => (
          <div
            key={item.id}
            className="group flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-brand-200 hover:bg-brand-50/50 transition-all cursor-pointer"
          >
            <div 
              className="flex-1 min-w-0 mr-3"
              onClick={() => onSelect(item)}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-600 uppercase tracking-wider">
                  {item.type}
                </span>
                <span className="text-xs text-slate-400">
                  {new Date(item.timestamp).toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm text-slate-700 truncate font-medium">
                {item.value}
              </p>
            </div>
            
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
               <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(item);
                }}
                className="p-1.5 text-brand-600 hover:bg-brand-100 rounded-md"
                title="Restore"
              >
                <ArrowRight size={16} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(item.id);
                }}
                className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-md"
                title="Delete"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;
