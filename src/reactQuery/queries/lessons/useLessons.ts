import { useQuery } from '@tanstack/react-query';
import { lessonsService } from '../../../services/lessonsService';
import type { Lesson } from '../../../services/interfaces';
import { EQueries } from '../../types';

export const useLessons = () => {
  return useQuery<Lesson[], Error>({
    queryKey: [EQueries.lessons],
    queryFn: () => lessonsService.getLessons(),
  });
};
