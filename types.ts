export enum AppStep {
  UPLOAD = 'UPLOAD',
  CONFIG = 'CONFIG',
  RESULTS = 'RESULTS'
}

export interface ImageFile {
  file: File;
  previewUrl: string;
  width: number;
  height: number;
}

export interface SplitResult {
  id: number;
  blob: Blob;
  url: string;
  filename: string;
  row: number;
  col: number;
  sizeFormatted: string;
  selected: boolean;
}

export interface ImageFilters {
  brightness: number;
  contrast: number;
  grayscale: boolean;
  sepia: boolean;
}

export interface WatermarkConfig {
  text: string;
  color: string;
  opacity: number;
}

export interface GridConfig {
  rows: number;
  cols: number;
  outputSize: {
    enabled: boolean;
    width: number;
    height: number;
  };
}
