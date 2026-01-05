export type QRType = 'url' | 'text' | 'phone' | 'email';

export interface QRData {
  type: QRType;
  value: string;
}

export interface QRStyle {
  size: number;
  fgColor: string;
  bgColor: string;
}

export interface HistoryItem extends QRData {
  id: string;
  timestamp: number;
}
