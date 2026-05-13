import React, { useState } from 'react';
import Header from './components/Header';
import UploadScreen from './components/UploadScreen';
import ConfigScreen from './components/ConfigScreen';
import ResultScreen from './components/ResultScreen';
import ContactModal from './components/ContactModal';
import { AppStep, ImageFile, SplitResult } from './types';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.UPLOAD);
  const [imageFile, setImageFile] = useState<ImageFile | null>(null);
  const [results, setResults] = useState<SplitResult[]>([]);
  const [isContactOpen, setIsContactOpen] = useState(false);

  const handleImageSelected = (fileData: ImageFile) => {
    setImageFile(fileData);
    setStep(AppStep.CONFIG);
  };

  const handleSplitComplete = (splitResults: SplitResult[]) => {
    setResults(splitResults);
    setStep(AppStep.RESULTS);
  };

  const resetApp = () => {
    if (imageFile?.previewUrl) URL.revokeObjectURL(imageFile.previewUrl);
    results.forEach(r => URL.revokeObjectURL(r.url));
    
    setImageFile(null);
    setResults([]);
    setStep(AppStep.UPLOAD);
  };

  const scrollToSection = (id: string) => {
    if (step !== AppStep.UPLOAD) {
        resetApp();
        setTimeout(() => {
            const el = document.getElementById(id);
            el?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    } else {
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header 
        step={step} 
        onReset={resetApp} 
        onOpenContact={() => setIsContactOpen(true)}
      />
      
      <main className="flex-1 flex justify-center py-6 md:py-10">
        {step === AppStep.UPLOAD && (
          <div className="w-full px-4 md:px-10">
            <UploadScreen onImageSelected={handleImageSelected} />
            <Footer onOpenContact={() => setIsContactOpen(true)} onScrollTo={() => scrollToSection('huong-dan')} />
          </div>
        )}
        
        {step === AppStep.CONFIG && imageFile && (
          <ConfigScreen 
            imageFile={imageFile} 
            onBack={resetApp}
            onComplete={handleSplitComplete}
          />
        )}
        
        {step === AppStep.RESULTS && (
          <div className="w-full">
            <ResultScreen 
              results={results} 
              originalFileCount={results.length} 
            />
            <Footer onOpenContact={() => setIsContactOpen(true)} onScrollTo={() => scrollToSection('huong-dan')} />
          </div>
        )}
      </main>

      <ContactModal 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)} 
      />
    </div>
  );
};

const Footer: React.FC<{ onOpenContact: () => void, onScrollTo: () => void }> = ({ onOpenContact, onScrollTo }) => (
  <footer className="w-full bg-white dark:bg-[#1a2632] border-t border-slate-100 dark:border-slate-800 pt-16 pb-8">
    <div className="max-w-[1000px] mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-1 flex flex-col gap-4">
            <div className="flex items-center gap-2">
                <div className="size-8 rounded-lg bg-primary flex items-center justify-center text-white">
                    <span className="material-symbols-outlined text-lg">crop</span>
                </div>
                <span className="text-xl font-black text-slate-900 dark:text-white">Splitter Pro</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
                Công cụ trực tuyến giúp bạn chia nhỏ hình ảnh một cách nhanh chóng, an toàn và hoàn toàn miễn phí.
            </p>
        </div>

        <div>
            <h4 className="font-bold mb-4 text-slate-900 dark:text-white">Công cụ</h4>
            <ul className="space-y-2 text-sm text-slate-500">
                <li><button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="hover:text-primary transition-colors">Cắt ảnh</button></li>
                <li><button className="hover:text-primary transition-colors">Nén ảnh (Sắp có)</button></li>
                <li><button className="hover:text-primary transition-colors">Chuyển đổi (Sắp có)</button></li>
            </ul>
        </div>

        <div>
            <h4 className="font-bold mb-4 text-slate-900 dark:text-white">Hỗ trợ</h4>
            <ul className="space-y-2 text-sm text-slate-500">
                <li><button onClick={onScrollTo} className="hover:text-primary transition-colors">Hướng dẫn sử dụng</button></li>
                <li><button onClick={onOpenContact} className="hover:text-primary transition-colors">Liên hệ báo lỗi</button></li>
                <li><button className="hover:text-primary transition-colors">Câu hỏi thường gặp</button></li>
            </ul>
        </div>

        <div>
            <h4 className="font-bold mb-4 text-slate-900 dark:text-white">Pháp lý</h4>
            <ul className="space-y-2 text-sm text-slate-500">
                <li><a href="#" className="hover:text-primary transition-colors">Điều khoản dịch vụ</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Chính sách bảo mật</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Cookie</a></li>
            </ul>
        </div>
    </div>

    <div className="max-w-[1000px] mx-auto px-6 pt-8 border-t border-slate-50 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-slate-400 font-medium">
          © 2024 Image Splitter Pro. Phát triển với tâm huyết dành cho cộng đồng Designer.
        </p>
        <div className="flex gap-4">
            <span className="text-[10px] text-slate-300 dark:text-slate-600 font-black uppercase tracking-widest">v1.2.0 • STABLE</span>
        </div>
    </div>
  </footer>
);

export default App;
