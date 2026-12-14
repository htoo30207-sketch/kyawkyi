
import type { MovieCategory } from '../types/movie';

export const categories: MovieCategory[] = [
  {
    id: 'cat-001',
    name: 'Action',
    slug: 'action',
    description: 'Action and adventure movies',
  },
  {
    id: 'cat-002',
    name: 'Fantasy',
    slug: 'fantasy',
    description: 'Fantasy and magical stories',
  },
  {
    id: 'cat-003',
    name: 'Romance',
    slug: 'romance',
    description: 'Romantic movie stories',
  },
  {
    id: 'cat-004',
    name: 'Horror',
    slug: 'horror',
    description: 'Horror and supernatural stories',
  },
  {
    id: 'cat-005',
    name: 'Comedy',
    slug: 'comedy',
    description: 'Funny and entertaining movies',
  },
  {
    id: 'cat-006',
    name: 'Animation',
    slug: 'animation',
    description: 'Animated movie stories',
  },
  {
    id: 'cat-007',
    name: 'Thriller',
    slug: 'thriller',
    description: 'Suspense and mystery movies',
  },
  {
    id: 'cat-008',
    name: 'Drama',
    slug: 'drama',
    description: 'Emotional and dramatic stories',
  },
];

export default categories;
