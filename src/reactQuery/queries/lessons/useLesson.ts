import { useQuery } from '@tanstack/react-query';
import { lessonsService } from '../../../services/lessonsService';
import type { Lesson } from '../../../services/interfaces';
import { EQueries } from '../../types';

export const useLesson = (id: string | undefined) => {
  return useQuery<Lesson, Error>({
    queryKey: [EQueries.lessons, id],
    queryFn: () => {
      if (!id) throw new Error('Lesson ID is required');
      return lessonsService.getLessonById(id);
    },
    enabled: !!id, 
  });
};