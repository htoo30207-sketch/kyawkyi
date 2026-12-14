
export const APP_NAME = 'Free Recup';

export const APP_DESCRIPTION =
  'Watch and explore amazing movie recaps for free.';

export const APP_VERSION = '1.0.0';

export const ITEMS_PER_PAGE = 12;

export const DEFAULT_LANGUAGE = 'English';

export const MOVIE_GENRES = [
  'Action',
  'Adventure',
  'Animation',
  'Comedy',
  'Drama',
  'Fantasy',
  'Horror',
  'Romance',
  'Thriller',
] as const;

export const SORT_OPTIONS = [
  {
    label: 'Latest',
    value: 'latest',
  },
  {
    label: 'Top Rated',
    value: 'rating',
  },
  {
    label: 'Title',
    value: 'title',
  },
] as const;

export const ROUTES = {
  home: '/',
  movies: '/movies',
  favorites: '/favorites',
  movieDetail: (id: string) => `/movies/${encodeURIComponent(id)}`,
  notFound: '*',
} as const;

