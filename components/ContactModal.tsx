import React, { useState } from 'react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
      <div className="bg-white dark:bg-[#1a2632] w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-slide-up flex flex-col md:flex-row">
        
        {/* Sidebar Info */}
        <div className="w-full md:w-[280px] bg-primary p-8 text-white flex flex-col justify-between">
          <div>
            <h3 className="text-2xl font-black mb-4">Liên hệ</h3>
            <p className="text-blue-100 text-sm mb-8">Chúng tôi luôn sẵn sàng lắng nghe ý kiến đóng góp của bạn để hoàn thiện sản phẩm.</p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-blue-200">mail</span>
                <span className="text-sm font-medium">hello@splitter.pro</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-blue-200">location_on</span>
                <span className="text-sm font-medium">TP. Hồ Chí Minh, Việt Nam</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-blue-200">public</span>
                <span className="text-sm font-medium">www.imagesplitter.pro</span>
              </div>
            </div>
          </div>

          <div className="pt-8">
            <p className="text-[10px] font-bold uppercase tracking-widest text-blue-200">Theo dõi chúng tôi</p>
            <div className="flex gap-4 mt-3">
              <button className="size-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                 <span className="material-symbols-outlined text-sm">share</span>
              </button>
              <button className="size-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                 <span className="material-symbols-outlined text-sm">thumb_up</span>
              </button>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="flex-1 p-8 relative">
          <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>

          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center animate-fade-in">
              <div className="size-20 rounded-full bg-green-100 text-green-600 flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-4xl">check_circle</span>
              </div>
              <h4 className="text-xl font-bold mb-2">Đã gửi thành công!</h4>
              <p className="text-sm text-slate-500">Cảm ơn bạn đã đóng góp ý kiến. Chúng tôi sẽ phản hồi sớm nhất có thể.</p>
            </div>
          ) : (
            <>
              <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">Gửi tin nhắn cho chúng tôi</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Họ và tên</label>
                  <input required type="text" className="w-full rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 focus:ring-primary focus:border-primary px-4 py-3" placeholder="Nguyễn Văn A" />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Email của bạn</label>
                  <input required type="email" className="w-full rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 focus:ring-primary focus:border-primary px-4 py-3" placeholder="name@example.com" />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Nội dung</label>
                  <textarea required rows={4} className="w-full rounded-xl border-slate-200 dark:bg-slate-800 dark:border-slate-700 focus:ring-primary focus:border-primary px-4 py-3 resize-none" placeholder="Chia sẻ ý tưởng hoặc báo lỗi cho chúng tôi..."></textarea>
                </div>
                <button type="submit" className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98]">
                  Gửi yêu cầu ngay
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactModal;
