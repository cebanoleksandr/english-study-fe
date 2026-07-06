export interface User {
  id: string;
  email: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
}

export interface RegisterDto {
  email: string;
  password: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface User {
  id: string;
  email: string;
  createdAt?: string;
  updatedAt?: string;
}

// src/services/interfaces.ts

export interface CreateLessonDto {
  topic: string;
  level: string;
}

export interface LessonWord {
  word: string;
  translation: string;
  transcription: string;
}

export interface LessonQuiz {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface Lesson {
  id: string;
  topic: string;
  level: string;
  words: LessonWord[] | null;
  text: string | null;
  quiz: LessonQuiz[] | null;
  createdAt: string;
}

export interface SubmitQuizDto {
  answers: string[];
}

export interface QuizResultDetail {
  question: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
}

export interface QuizResult {
  totalQuestions: number;
  correctAnswers: number;
  score: number;
  details: QuizResultDetail[];
}
