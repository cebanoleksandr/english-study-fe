import { useMutation } from '@tanstack/react-query';
import type { AuthResponse, LoginDto, RegisterDto } from '../../../services/interfaces';
import { authService } from '../../../services/authServise';

export const EAuthMutations = {
  login: 'login',
  register: 'register',
} as const;

export const useLoginMutation = () => {
  return useMutation<AuthResponse, Error, LoginDto>({
    mutationKey: [EAuthMutations.login],
    mutationFn: (dto: LoginDto) => authService.login(dto),
    onSuccess: (data) => {
      console.log('Успішний вхід, користувач:', data.user);
      // Тут можна оновити глобальний стейт користувача (наприклад, у Context або Zustand)
      window.location.href = `${import.meta.env.BASE_URL}#/app`;
    },
    onError: (error) => {
      console.error('Помилка авторизації:', error.message);
    },
  });
};

export const useRegisterMutation = () => {
  return useMutation<AuthResponse, Error, RegisterDto>({
    mutationKey: [EAuthMutations.register],
    mutationFn: (dto: RegisterDto) => authService.register(dto),
    onSuccess: (data) => {
      console.log('Успішна реєстрація, користувач:', data.user);
      // Тут можна оновити глобальний стейт користувача (наприклад, у Context або Zustand)
      window.location.href = `${import.meta.env.BASE_URL}#/app`;
    },
    onError: (error) => {
      console.error('Помилка реєстрації:', error.message);
    },
  });
};