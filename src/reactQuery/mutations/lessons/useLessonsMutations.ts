import { useMutation, useQueryClient } from '@tanstack/react-query';
import { lessonsService } from '../../../services/lessonsService';
import type { CreateLessonDto, Lesson } from '../../../services/interfaces';
import { EQueries } from '../../types';

export const useGenerateLesson = () => {
  const queryClient = useQueryClient();

  return useMutation<Lesson, Error, CreateLessonDto>({
    mutationFn: (dto) => lessonsService.generateLesson(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [EQueries.lessons] });
    },
  });
};