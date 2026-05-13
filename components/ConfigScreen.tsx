import React, { useState } from 'react';
import { ImageFile, SplitResult, ImageFilters, WatermarkConfig, GridConfig } from '../types';
import { splitImage } from '../services/imageService';

interface ConfigScreenProps {
  imageFile: ImageFile;
  onBack: () => void;
  onComplete: (results: SplitResult[]) => void;
}

const ConfigScreen: React.FC<ConfigScreenProps> = ({ imageFile, onBack, onComplete }) => {
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(3);
  const [isProcessing, setIsProcessing] = useState(false);
  const [zoom, setZoom] = useState(100);
  
  const [filters, setFilters] = useState<ImageFilters>({
    brightness: 100,
    contrast: 100,
    grayscale: false,
    sepia: false
  });

  const [watermark, setWatermark] = useState<WatermarkConfig>({
    text: '',
    color: '#ffffff',
    opacity: 50
  });

  const [gridConfig, setGridConfig] = useState<GridConfig>({
    rows: 3,
    cols: 3,
    outputSize: {
      enabled: false,
      width: 1080,
      height: 1080
    }
  });

  const handleSplit = async () => {
    setIsProcessing(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      const results = await splitImage(
        imageFile.previewUrl, 
        rows, 
        cols, 
        imageFile.file.name, 
        filters, 
        watermark,
        { ...gridConfig, rows, cols }
      );
      onComplete(results);
    } catch (error) {
      console.error("Splitting failed", error);
      alert("Đã có lỗi xảy ra khi xử lý ảnh.");
    } finally {
      setIsProcessing(false);
    }
  };

  const getPreviewFilterStyle = () => {
    let style = `brightness(${filters.brightness}%) contrast(${filters.contrast}%)`;
    if (filters.grayscale) style += ' grayscale(100%)';
    if (filters.sepia) style += ' sepia(100%)';
    return style;
  };

  return (
    <div className="w-full max-w-[1440px] mx-auto p-4 md:p-8 lg:py-6 animate-fade-in">
      <div className="flex flex-col lg:flex-row gap-8 items-start h-full">
        {/* Left Column: Controls */}
        <div className="w-full lg:w-[400px] flex flex-col gap-4 shrink-0 lg:h-[calc(100vh-140px)] relative">
          
          <div className="flex-1 flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
            {/* Grid Layout */}
            <div className="bg-white dark:bg-[#1a2632] p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
             <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
               <span className="material-symbols-outlined text-primary">grid_on</span>
               Bố cục lưới
             </h3>
             <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Số dòng</label>
                  <input type="number" min="1" max="10" value={rows} onChange={e => setRows(Number(e.target.value))} className="w-full rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 font-bold" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Số cột</label>
                  <input type="number" min="1" max="10" value={cols} onChange={e => setCols(Number(e.target.value))} className="w-full rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 font-bold" />
                </div>
             </div>
          </div>

          {/* Filters & Effects */}
          <div className="bg-white dark:bg-[#1a2632] p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
             <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
               <span className="material-symbols-outlined text-primary">palette</span>
               Hiệu ứng màu
             </h3>
             <div className="space-y-4">
                <div className="flex gap-2">
                   <button onClick={() => setFilters({...filters, grayscale: !filters.grayscale})} className={`flex-1 py-2 px-3 rounded-xl border text-xs font-bold transition-all ${filters.grayscale ? 'bg-primary text-white border-primary' : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>B&W</button>
                   <button onClick={() => setFilters({...filters, sepia: !filters.sepia})} className={`flex-1 py-2 px-3 rounded-xl border text-xs font-bold transition-all ${filters.sepia ? 'bg-amber-600 text-white border-amber-600' : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>Sepia</button>
                </div>
                <input type="range" min="50" max="150" value={filters.brightness} onChange={e => setFilters({...filters, brightness: Number(e.target.value)})} className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary" />
             </div>
          </div>

          {/* Watermark Section */}
          <div className="bg-white dark:bg-[#1a2632] p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
             <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
               <span className="material-symbols-outlined text-primary">branding_watermark</span>
               Watermark (Dấu chữ)
             </h3>
             <div className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Nhập nội dung đóng dấu..." 
                  value={watermark.text}
                  onChange={e => setWatermark({...watermark, text: e.target.value})}
                  className="w-full rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 text-sm"
                />
                {watermark.text && (
                  <div className="flex items-center gap-4">
                    <input type="color" value={watermark.color} onChange={e => setWatermark({...watermark, color: e.target.value})} className="size-8 rounded border-none bg-transparent cursor-pointer" />
                    <div className="flex-1">
                      <label className="text-[10px] font-bold text-slate-400 block mb-1 uppercase">Độ mờ: {watermark.opacity}%</label>
                      <input type="range" min="10" max="100" value={watermark.opacity} onChange={e => setWatermark({...watermark, opacity: Number(e.target.value)})} className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none accent-primary" />
                    </div>
                  </div>
                )}
             </div>
          </div>

          {/* Resize Section */}
          <div className="bg-white dark:bg-[#1a2632] p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
             <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">aspect_ratio</span>
                  Đổi kích thước
                </h3>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked={gridConfig.outputSize.enabled} onChange={e => setGridConfig({...gridConfig, outputSize: {...gridConfig.outputSize, enabled: e.target.checked}})} className="sr-only peer" />
                  <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                </label>
             </div>
             
             {gridConfig.outputSize.enabled && (
               <div className="grid grid-cols-2 gap-4 animate-fade-in">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Chiều rộng (px)</label>
                    <input type="number" value={gridConfig.outputSize.width} onChange={e => setGridConfig({...gridConfig, outputSize: {...gridConfig.outputSize, width: Number(e.target.value)}})} className="w-full rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 text-sm font-bold" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Chiều cao (px)</label>
                    <input type="number" value={gridConfig.outputSize.height} onChange={e => setGridConfig({...gridConfig, outputSize: {...gridConfig.outputSize, height: Number(e.target.value)}})} className="w-full rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 text-sm font-bold" />
                  </div>
               </div>
             )}
          </div>
          </div>

          {/* Fixed Action Button */}
          <div className="pt-2 pb-6 lg:pb-0 sticky bottom-0 bg-background-light dark:bg-background-dark z-20 shrink-0">
            <button 
              onClick={handleSplit}
              disabled={isProcessing}
              className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-xl shadow-primary/20 flex items-center justify-center gap-3 transition-all hover:-translate-y-1 disabled:opacity-50"
            >
              {isProcessing ? <span className="material-symbols-outlined animate-spin">sync</span> : <span className="material-symbols-outlined">auto_awesome</span>}
              {isProcessing ? 'Đang xử lý...' : 'Cắt ảnh ngay'}
            </button>
          </div>
        </div>

        {/* Right Column: Preview */}
        <div className="flex-1 w-full bg-white dark:bg-[#1a2632] rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col overflow-hidden relative min-h-[500px]">
          <div className="absolute top-6 right-6 z-20 flex gap-2">
             <button onClick={() => setZoom(Math.max(25, zoom - 25))} className="size-12 rounded-2xl bg-white/90 dark:bg-slate-800/90 shadow-xl flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-primary transition-colors backdrop-blur">
                <span className="material-symbols-outlined">zoom_out</span>
             </button>
             <button onClick={() => setZoom(Math.min(200, zoom + 25))} className="size-12 rounded-2xl bg-white/90 dark:bg-slate-800/90 shadow-xl flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-primary transition-colors backdrop-blur">
                <span className="material-symbols-outlined">zoom_in</span>
             </button>
          </div>

          <div className="flex-1 bg-checkerboard flex items-center justify-center overflow-hidden p-10 md:p-20">
             <div 
              className="relative transition-transform duration-300"
              style={{ transform: `scale(${zoom / 100})` }}
             >
                <img 
                  src={imageFile.previewUrl} 
                  className="max-h-[60vh] w-auto shadow-2xl rounded-lg"
                  style={{ filter: getPreviewFilterStyle() }}
                />
                
                {/* Watermark Preview Overlay */}
                {watermark.text && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
                     <p className="text-center font-bold px-4 break-all" style={{ color: watermark.color, opacity: watermark.opacity / 100, fontSize: `${zoom / 2}px` }}>
                       {watermark.text}
                     </p>
                  </div>
                )}
                
                {/* Grid Lines */}
                <div 
                  className="absolute inset-0 grid pointer-events-none"
                  style={{
                    gridTemplateColumns: `repeat(${cols}, 1fr)`,
                    gridTemplateRows: `repeat(${rows}, 1fr)`
                  }}
                >
                   {Array.from({ length: rows * cols }).map((_, i) => (
                      <div key={i} className="border border-white/30 border-dashed mix-blend-difference" />
                   ))}
                </div>
             </div>
          </div>
          
          <div className="px-8 py-4 border-t border-slate-50 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50">
             <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Xem trước • {zoom}%</span>
                <span className="text-xs font-bold text-slate-900 dark:text-white">{gridConfig.outputSize.enabled ? `${gridConfig.outputSize.width}x${gridConfig.outputSize.height}` : 'Tỷ lệ gốc'} / Mảnh</span>
             </div>
             <span className="text-xs font-bold text-primary">{rows * cols} mảnh sẽ được tạo</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfigScreen;
