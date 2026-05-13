import React, { useState, useEffect } from 'react';
import { SplitResult } from '../types';

interface ResultScreenProps {
  results: SplitResult[];
  originalFileCount: number;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ results: initialResults }) => {
  const [results, setResults] = useState<SplitResult[]>([]);

  useEffect(() => {
    setResults(initialResults.map(r => ({ ...r, selected: true })));
  }, [initialResults]);

  const toggleSelect = (id: number) => {
    setResults(prev => prev.map(r => r.id === id ? { ...r, selected: !r.selected } : r));
  };

  const selectAll = (selected: boolean) => {
    setResults(prev => prev.map(r => ({ ...r, selected })));
  };
  
  const handleDownload = (result: SplitResult) => {
    const link = document.createElement('a');
    link.href = result.url;
    link.download = result.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadSelected = () => {
    const selectedResults = results.filter(r => r.selected);
    if (selectedResults.length === 0) {
      alert("Vui lòng chọn ít nhất một ảnh để tải!");
      return;
    }

    if (confirm(`Bạn có muốn tải xuống ${selectedResults.length} ảnh đã chọn?`)) {
        selectedResults.forEach((r, i) => {
            setTimeout(() => handleDownload(r), i * 350);
        });
    }
  };

  const selectedCount = results.filter(r => r.selected).length;

  return (
    <div className="w-full max-w-[1200px] mx-auto px-6 py-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-3">Thành phẩm hoàn tất!</h2>
          <p className="text-slate-500 dark:text-slate-400">
            Bạn có thể chọn từng mảnh ảnh để tải về hoặc tải toàn bộ các mảnh đã đánh dấu.
          </p>
        </div>
        <div className="flex gap-4">
           <button onClick={() => selectAll(true)} className="text-xs font-bold text-primary hover:underline">Chọn tất cả</button>
           <button onClick={() => selectAll(false)} className="text-xs font-bold text-slate-400 hover:underline">Bỏ chọn hết</button>
        </div>
      </div>

      <div className="bg-white dark:bg-[#1a2634] rounded-2xl border border-slate-100 dark:border-slate-800 p-6 mb-8 shadow-sm flex flex-col sm:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="size-12 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-2xl">check_circle</span>
          </div>
          <div>
             <p className="text-lg font-bold">Đã chọn {selectedCount} / {results.length} mảnh</p>
             <p className="text-xs text-slate-400 uppercase font-bold tracking-widest">Định dạng đầu ra: PNG</p>
          </div>
        </div>

        <button 
          onClick={handleDownloadSelected}
          disabled={selectedCount === 0}
          className="w-full sm:w-auto px-8 h-14 rounded-2xl bg-primary hover:bg-blue-600 text-white font-bold shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:grayscale"
        >
          <span className="material-symbols-outlined">download_for_offline</span>
          Tải các ảnh đã chọn
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 pb-20">
        {results.map((item) => (
          <div 
            key={item.id} 
            onClick={() => toggleSelect(item.id)}
            className={`group relative bg-white dark:bg-[#1a2634] rounded-2xl border-2 overflow-hidden transition-all duration-300 cursor-pointer
              ${item.selected ? 'border-primary shadow-lg ring-4 ring-primary/5' : 'border-transparent shadow-sm grayscale opacity-60 hover:grayscale-0 hover:opacity-100'}
            `}
          >
            <div className="relative aspect-square bg-checkerboard">
              <div 
                className="absolute inset-0 bg-contain bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url(${item.url})` }}
              ></div>
              
              {/* Selection Indicator */}
              <div className={`absolute top-3 right-3 size-6 rounded-full flex items-center justify-center border-2 transition-all
                ${item.selected ? 'bg-primary border-primary text-white scale-110' : 'bg-white/50 border-white text-transparent'}
              `}>
                <span className="material-symbols-outlined text-[16px] font-black">check</span>
              </div>

              {/* Index Badge */}
              <div className="absolute bottom-3 left-3 px-2 py-0.5 bg-black/60 backdrop-blur rounded text-[10px] font-bold text-white tracking-widest uppercase">
                 Tile #{item.id}
              </div>
            </div>
            
            <div className="p-4 flex items-center justify-between gap-3 bg-white dark:bg-[#1a2634]">
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-400 truncate uppercase mb-1">{item.sizeFormatted}</p>
                <p className="text-sm font-bold truncate">{item.filename}</p>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); handleDownload(item); }}
                className="size-8 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-primary transition-colors flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[18px]">download</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResultScreen;
