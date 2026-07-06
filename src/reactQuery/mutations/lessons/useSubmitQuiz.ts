import { useMutation, useQueryClient } from '@tanstack/react-query';
import { lessonsService } from '../../../services/lessonsService';
import type { SubmitQuizDto, QuizResult } from '../../../services/interfaces';
import { EQueries } from '../../types';

export const useSubmitQuiz = (lessonId: string) => {
  const queryClient = useQueryClient();

  return useMutation<QuizResult, Error, SubmitQuizDto>({
    mutationFn: (dto) => lessonsService.submitQuiz(lessonId, dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [EQueries.lessons, lessonId] });
    },
  });
};
