import { SplitResult, ImageFilters, WatermarkConfig, GridConfig } from '../types';

export const loadImage = (url: string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
};

export const formatBytes = (bytes: number, decimals = 1) => {
  if (!+bytes) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
};

export const splitImage = async (
  imageSource: string, 
  rows: number, 
  cols: number, 
  originalFilename: string,
  filters: ImageFilters,
  watermark: WatermarkConfig,
  gridConfig: GridConfig
): Promise<SplitResult[]> => {
  const img = await loadImage(imageSource);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  if (!ctx) {
    throw new Error('Could not get canvas context');
  }

  const segmentWidth = img.naturalWidth / cols;
  const segmentHeight = img.naturalHeight / rows;
  const results: SplitResult[] = [];
  
  const nameBase = originalFilename.replace(/\.[^/.]+$/, "");

  let count = 1;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Xác định kích thước canvas (Resize nếu được bật)
      const targetWidth = gridConfig.outputSize.enabled ? gridConfig.outputSize.width : segmentWidth;
      const targetHeight = gridConfig.outputSize.enabled ? gridConfig.outputSize.height : segmentHeight;

      canvas.width = targetWidth;
      canvas.height = targetHeight;
      
      ctx.clearRect(0, 0, targetWidth, targetHeight);
      
      // Áp dụng bộ lọc
      let filterString = `brightness(${filters.brightness}%) contrast(${filters.contrast}%)`;
      if (filters.grayscale) filterString += ' grayscale(100%)';
      if (filters.sepia) filterString += ' sepia(100%)';
      ctx.filter = filterString;

      // Vẽ ảnh (tự động scale nếu resize)
      ctx.drawImage(
        img,
        c * segmentWidth,
        r * segmentHeight,
        segmentWidth,
        segmentHeight,
        0,
        0,
        targetWidth,
        targetHeight
      );

      // Reset filter để vẽ watermark
      ctx.filter = 'none';

      // Chèn Watermark nếu có
      if (watermark.text) {
        ctx.font = `bold ${Math.max(12, targetWidth / 15)}px Inter, sans-serif`;
        ctx.fillStyle = watermark.color;
        ctx.globalAlpha = watermark.opacity / 100;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        // Đổ bóng cho text dễ đọc
        ctx.shadowColor = "rgba(0,0,0,0.5)";
        ctx.shadowBlur = 4;
        ctx.fillText(watermark.text, targetWidth / 2, targetHeight / 2);
        ctx.globalAlpha = 1.0;
        ctx.shadowBlur = 0;
      }

      const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
      
      if (blob) {
        const url = URL.createObjectURL(blob);
        results.push({
          id: count,
          blob,
          url,
          filename: `${nameBase}_tile_${count}.png`,
          row: r + 1,
          col: c + 1,
          sizeFormatted: formatBytes(blob.size),
          selected: true
        });
        count++;
      }
    }
  }

  return results;
};
