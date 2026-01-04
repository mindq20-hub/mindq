
export type Language = 'en' | 'zh' | 'hi' | 'es' | 'fr' | 'ar' | 'bn' | 'ru' | 'pt' | 'id';

export interface Question {
  id: number;
  text: string;
  image?: string;
  options: string[];
  correctIndex: number;
  category: 'logic' | 'spatial' | 'verbal' | 'math';
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface UserResponse {
  questionId: number;
  selectedIndex: number | null;
  timeSpent: number;
}

export interface UserStats {
  id: string;
  name: string;
  gender: 'masculino' | 'feminino' | 'outro';
  country: string;
  score: number;
  iqEstimate: number;
  completedAt: Date;
  paid: boolean;
}

export interface AppState {
  userName: string;
  userGender: 'masculino' | 'feminino' | 'outro' | '';
  userCountry: string;
  currentQuestionIndex: number;
  responses: Record<number, number | null>;
  timeRemaining: Record<number, number>;
  status: 'landing' | 'onboarding' | 'quiz' | 'finished' | 'payment' | 'admin' | 'privacy' | 'terms' | 'science' | 'admin-login' | 'certificate';
  language: Language;
}
