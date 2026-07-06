import { useQuery, useQueryClient } from '@tanstack/react-query';
import type { User } from '../../../services/interfaces';
import { userService } from '../../../services/userService';
import { AUTH_TOKEN_KEY } from '../../../constants';
import { EQueries } from '../../types';

export const USER_QUERY_KEY = [EQueries.user, EQueries.me];

export const useMe = () => {
  const queryClient = useQueryClient();

  const query = useQuery<User, Error>({
    queryKey: USER_QUERY_KEY,
    queryFn: () => userService.getMe(),
    enabled: !!localStorage.getItem(AUTH_TOKEN_KEY),
    retry: false, 
    staleTime: 5 * 60 * 1000,
  });

  const clearUserCache = () => {
    queryClient.setQueryData(USER_QUERY_KEY, null);
  };

  return {
    user: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
    clearUserCache,
  };
};
