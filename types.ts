export enum View {
  CAMPUS = 'CAMPUS',
  TUTOR = 'TUTOR',
  ARCHITECTURE = 'ARCHITECTURE', // Deprecated in UI, moved to Settings
  CHAT = 'CHAT',
  SETTINGS = 'SETTINGS',
  USER = 'USER'
}

export type Theme = 'light' | 'dark' | 'system';

export interface SystemMetric {
  name: string;
  value: number;
  unit: string;
  limit: number;
  color: string;
}

export interface GradeData {
  subject: string;
  score: number;
  avg: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface SoftwareContext {
  name: string;
  status: 'Idle' | 'Analyzing' | 'Guiding';
  detectedElements: number;
  lastAction: string;
}