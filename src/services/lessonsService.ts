import { api } from './index';
import type { CreateLessonDto, Lesson, QuizResult, SubmitQuizDto } from './interfaces';

export const lessonsService = {
  async generateLesson(dto: CreateLessonDto): Promise<Lesson> {
    const { data } = await api.post<Lesson>('/lessons/generate', dto);
    return data;
  },

  async getLessons(): Promise<Lesson[]> {
    const { data } = await api.get<Lesson[]>('/lessons');
    return data;
  },

  async getLessonById(id: string): Promise<Lesson> {
    const { data } = await api.get<Lesson>(`/lessons/${id}`);
    return data;
  },

  async submitQuiz(id: string, dto: SubmitQuizDto): Promise<QuizResult> {
    const { data } = await api.post<QuizResult>(`/lessons/${id}/quiz/submit`, dto);
    return data;
  }
};