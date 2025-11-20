export enum View {
  LEARN = 'LEARN',
  QUIZ = 'QUIZ',
  AI_TUTOR = 'AI_TUTOR',
}

export interface FractionData {
  fraction: string;
  percentage: string;
  decimal: string;
  note?: string;
  family?: string; // e.g., "1/7 family", "1/9 family"
}

export interface QuizQuestion {
  question: string;
  correctAnswer: string;
  options: string[];
  explanation: string;
  type: 'DIRECT' | 'CALCULATION';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
