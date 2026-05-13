import React from 'react';
import { AppStep } from '../types';

interface HeaderProps {
  step: AppStep;
  onReset: () => void;
  onOpenContact: () => void;
}

const Header: React.FC<HeaderProps> = ({ step, onReset, onOpenContact }) => {
  const handleScrollToGuide = () => {
    if (step !== AppStep.UPLOAD) {
        onReset();
        setTimeout(() => {
            document.getElementById('huong-dan')?.scrollIntoView({ behavior: 'smooth' });
        }, 200);
    } else {
        document.getElementById('huong-dan')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-gray-100 dark:border-gray-800 bg-white/90 dark:bg-[#1a2632]/90 backdrop-blur-md px-6 py-4 lg:px-12 shadow-sm transition-all">
      <div className="flex items-center gap-3 cursor-pointer group" onClick={onReset}>
        <div className="flex items-center justify-center text-white bg-primary p-2 rounded-xl shadow-lg shadow-primary/30 transition-transform group-hover:scale-110">
          <span className="material-symbols-outlined text-xl">crop</span>
        </div>
        <h2 className="text-xl font-black leading-tight tracking-tighter text-slate-900 dark:text-white">
          Splitter <span className="text-primary">Pro</span>
        </h2>
      </div>

      <div className="hidden md:flex flex-1 justify-end gap-10 items-center">
        <nav className="flex items-center gap-8">
          <button onClick={onReset} className="text-sm font-bold hover:text-primary transition-colors text-slate-600 dark:text-gray-300">
            Trang chủ
          </button>
          <button onClick={handleScrollToGuide} className="text-sm font-bold hover:text-primary transition-colors text-slate-600 dark:text-gray-300">
            Hướng dẫn
          </button>
          <button onClick={onOpenContact} className="text-sm font-bold hover:text-primary transition-colors text-slate-600 dark:text-gray-300">
            Liên hệ & Góp ý
          </button>
        </nav>
        
        {step === AppStep.RESULTS && (
             <button 
             onClick={onReset}
             className="flex items-center justify-center rounded-xl h-10 px-5 bg-primary hover:bg-blue-600 text-white text-sm font-bold transition-all shadow-lg shadow-primary/20"
           >
             <span className="material-symbols-outlined text-[18px] mr-2">add_photo_alternate</span>
             Tải ảnh mới
           </button>
        )}
      </div>

      <div className="md:hidden flex items-center gap-4">
        {step === AppStep.RESULTS && (
            <button onClick={onReset} className="text-primary">
                <span className="material-symbols-outlined">add_box</span>
            </button>
        )}
        <button onClick={onOpenContact} className="p-2 text-slate-900 dark:text-white">
          <span className="material-symbols-outlined">menu_open</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
