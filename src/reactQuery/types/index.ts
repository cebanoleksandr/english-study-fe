export const EQueries = {
  lessons: 'lessons',
  user: 'user',
  me: 'me',
} as const;

export type EQueries = typeof EQueries[keyof typeof EQueries];
