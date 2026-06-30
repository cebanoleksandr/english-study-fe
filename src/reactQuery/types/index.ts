export const EQueries = {
  // getPostComments: 'getPostComments',
  // getPosts: 'getPosts',
} as const;

export type EQueries = typeof EQueries[keyof typeof EQueries];
