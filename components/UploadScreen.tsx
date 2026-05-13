import React, { useCallback, useState } from 'react';
import { ImageFile } from '../types';

interface UploadScreenProps {
  onImageSelected: (imageFile: ImageFile) => void;
}

const UploadScreen: React.FC<UploadScreenProps> = ({ onImageSelected }) => {
  const [isDragging, setIsDragging] = useState(false);

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
        alert('Vui lòng chọn một tệp hình ảnh hợp lệ (JPG, PNG, WebP).');
        return;
    }

    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      onImageSelected({
        file,
        previewUrl: url,
        width: img.naturalWidth,
        height: img.naturalHeight,
      });
    };
    img.src = url;
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  return (
    <div className="flex flex-col max-w-[1000px] w-full gap-16 mx-auto animate-fade-in pb-20">
      {/* Hero Section */}
      <div className="flex flex-col gap-6 text-center">
        <div className="inline-flex items-center self-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Công cụ miễn phí 100%
        </div>
        <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight text-slate-900 dark:text-white">
          Chia nhỏ hình ảnh <br />
          <span className="text-primary">Đơn giản & Chuyên nghiệp</span>
        </h1>
        <p className="text-slate-500 dark:text-gray-400 text-lg md:text-xl font-normal leading-relaxed max-w-3xl mx-auto">
          Cắt ảnh thành lưới cho Instagram, tạo banner web hoặc chia nhỏ ảnh lớn để in ấn. 
          Xử lý an toàn ngay trên trình duyệt của bạn.
        </p>
      </div>

      {/* Upload Zone */}
      <div className="flex flex-col rounded-3xl bg-white dark:bg-[#1a2632] shadow-2xl shadow-primary/5 overflow-hidden border border-slate-100 dark:border-slate-800">
        <div className="flex flex-col p-4 md:p-8">
          <div 
            className={`group relative flex flex-col items-center justify-center gap-8 rounded-2xl border-2 border-dashed transition-all px-6 py-20 cursor-pointer
              ${isDragging 
                ? 'border-primary bg-blue-50 dark:bg-blue-900/20' 
                : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/30 hover:bg-white dark:hover:bg-slate-800 hover:border-primary/50'
              }`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => document.getElementById('file-upload')?.click()}
          >
            <div className="size-20 rounded-2xl bg-primary text-white flex items-center justify-center shadow-xl shadow-primary/20 transition-transform group-hover:scale-110 group-hover:rotate-3">
              <span className="material-symbols-outlined text-4xl">add_photo_alternate</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <p className="text-xl font-bold text-slate-900 dark:text-white">
                Kéo và thả ảnh của bạn vào đây
              </p>
              <p className="text-sm text-slate-500 dark:text-gray-400">
                Hỗ trợ PNG, JPG, WEBP • Tối đa 15MB
              </p>
            </div>
            <button className="flex items-center justify-center gap-2 rounded-xl h-12 px-8 bg-primary hover:bg-blue-600 text-white font-bold transition-all shadow-lg shadow-primary/25">
              <span className="material-symbols-outlined">upload_file</span>
              <span>Chọn ảnh từ máy tính</span>
            </button>
            <input 
              id="file-upload" 
              type="file" 
              accept="image/*" 
              className="hidden" 
              onChange={handleFileInput}
            />
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col gap-4 p-6 rounded-2xl bg-white dark:bg-[#1a2632] border border-slate-100 dark:border-slate-800">
          <div className="size-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
            <span className="material-symbols-outlined">security</span>
          </div>
          <h3 className="font-bold text-lg">Quyền riêng tư</h3>
          <p className="text-sm text-slate-500 dark:text-gray-400 leading-relaxed">
            Ảnh của bạn được xử lý cục bộ trên trình duyệt. Chúng tôi không tải ảnh lên máy chủ, đảm bảo an toàn tuyệt đối.
          </p>
        </div>
        <div className="flex flex-col gap-4 p-6 rounded-2xl bg-white dark:bg-[#1a2632] border border-slate-100 dark:border-slate-800">
          <div className="size-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
            <span className="material-symbols-outlined">auto_fix_high</span>
          </div>
          <h3 className="font-bold text-lg">Hiệu ứng tích hợp</h3>
          <p className="text-sm text-slate-500 dark:text-gray-400 leading-relaxed">
            Không chỉ cắt ảnh, bạn còn có thể chỉnh độ sáng, tương phản và áp dụng các bộ lọc nghệ thuật ngay lập tức.
          </p>
        </div>
        <div className="flex flex-col gap-4 p-6 rounded-2xl bg-white dark:bg-[#1a2632] border border-slate-100 dark:border-slate-800">
          <div className="size-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
            <span className="material-symbols-outlined">grid_view</span>
          </div>
          <h3 className="font-bold text-lg">Lưới tùy biến</h3>
          <p className="text-sm text-slate-500 dark:text-gray-400 leading-relaxed">
            Dễ dàng chia ảnh thành bất kỳ số lượng dòng và cột nào (tối đa 10x10) phù hợp cho mọi nhu cầu.
          </p>
        </div>
      </div>

      {/* How it works */}
      <div id="huong-dan" className="flex flex-col gap-10">
        <div className="text-center">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">3 bước đơn giản để có bộ ảnh hoàn hảo</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          <div className="hidden md:block absolute top-10 left-[15%] right-[15%] h-0.5 border-t-2 border-dashed border-slate-200 dark:border-slate-700 z-0"></div>
          
          <div className="relative flex flex-col items-center gap-4 text-center z-10">
            <div className="size-14 rounded-full bg-white dark:bg-slate-800 border-4 border-primary flex items-center justify-center font-black text-xl text-primary shadow-lg">1</div>
            <h4 className="font-bold">Tải hình ảnh</h4>
            <p className="text-xs text-slate-500">Chọn ảnh JPG/PNG từ máy của bạn</p>
          </div>

          <div className="relative flex flex-col items-center gap-4 text-center z-10">
            <div className="size-14 rounded-full bg-white dark:bg-slate-800 border-4 border-primary flex items-center justify-center font-black text-xl text-primary shadow-lg">2</div>
            <h4 className="font-bold">Cấu hình lưới</h4>
            <p className="text-xs text-slate-500">Chọn số mảnh ghép và bộ lọc màu</p>
          </div>

          <div className="relative flex flex-col items-center gap-4 text-center z-10">
            <div className="size-14 rounded-full bg-white dark:bg-slate-800 border-4 border-primary flex items-center justify-center font-black text-xl text-primary shadow-lg">3</div>
            <h4 className="font-bold">Tải kết quả</h4>
            <p className="text-xs text-slate-500">Lưu từng mảnh hoặc toàn bộ về máy</p>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="flex flex-col gap-8 bg-slate-50 dark:bg-slate-900/50 p-8 md:p-12 rounded-3xl">
        <h3 className="text-2xl font-black text-center">Câu hỏi thường gặp</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 bg-white dark:bg-[#1a2632] rounded-xl shadow-sm">
            <p className="font-bold mb-2">Tôi có thể chia tối đa bao nhiêu mảnh?</p>
            <p className="text-sm text-slate-500">Hiện tại công cụ hỗ trợ tối đa lưới 10x10, tức là 100 mảnh ghép nhỏ.</p>
          </div>
          <div className="p-5 bg-white dark:bg-[#1a2632] rounded-xl shadow-sm">
            <p className="font-bold mb-2">Định dạng ảnh tải về là gì?</p>
            <p className="text-sm text-slate-500">Tất cả ảnh được xuất ra định dạng PNG chất lượng cao để giữ nguyên độ sắc nét và độ trong suốt.</p>
          </div>
          <div className="p-5 bg-white dark:bg-[#1a2632] rounded-xl shadow-sm">
            <p className="font-bold mb-2">Công cụ có làm giảm chất lượng ảnh?</p>
            <p className="text-sm text-slate-500">Không, chúng tôi sử dụng Canvas Engine để cắt ảnh theo đúng độ phân giải gốc mà bạn cung cấp.</p>
          </div>
          <div className="p-5 bg-white dark:bg-[#1a2632] rounded-xl shadow-sm">
            <p className="font-bold mb-2">Tôi có phải trả phí không?</p>
            <p className="text-sm text-slate-500">Hoàn toàn không. Đây là công cụ mã nguồn mở phục vụ cộng đồng miễn phí mãi mãi.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadScreen;
