import { api } from './index';
import type { User } from './interfaces';

export const userService = {
  async getMe(): Promise<User> {
    const { data } = await api.get<User>('/users/me');
    return data;
  },
};
