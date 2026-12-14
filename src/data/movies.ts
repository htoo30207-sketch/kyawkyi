
import type { Movie } from '../types/movie';

export const movies: Movie[] = [
  {
    id: 'movie-001',
    title: 'Ne Zha 2',
    originalTitle: '哪吒之魔童闹海',
    description:
      'A powerful young hero faces ancient forces in an epic Chinese mythological adventure filled with magic, battles and destiny.',
    poster:
      'https://www.impawards.com/intl/china/2025/posters/nezha_mo_tong_nao_hai_xxlg.jpg',
    releaseYear: 2025,
    genre: ['Animation', 'Action', 'Fantasy', 'Adventure'],
    duration: '144 min',
    language: 'Chinese',
    country: 'China',
    featured: true,
  },
  {
    id: 'movie-002',
    title: 'White Snake: Afloat',
    originalTitle: '白蛇：浮生',
    description:
      'A magical Chinese fantasy romance following Xiaobai and Xu Xian through a world of spirits, adventure and legendary love.',
    poster:
      'https://image.tmdb.org/t/p/original/mTszIRmU7zKm4Nl03uEhlcQ5Dkz.jpg',
    releaseYear: 2024,
    genre: ['Animation', 'Fantasy', 'Adventure', 'Romance'],
    language: 'Chinese',
    country: 'China',
  },
  {
    id: 'movie-003',
    title: 'Deep Sea',
    originalTitle: '深海',
    description:
      'A young girl enters a mysterious underwater fantasy world filled with colorful creatures, strange adventures and emotional discoveries.',
    poster:
      'https://m.media-amazon.com/images/M/MV5BOGZhZTg3OTMtOGRiZC00YzFhLTg0ZjYtY2RiMmY4MGUxZWJkXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg',
    releaseYear: 2023,
    genre: ['Animation', 'Fantasy', 'Adventure'],
    language: 'Chinese',
    country: 'China',
  },
  {
    id: 'movie-004',
    title: 'New Gods: Yang Jian',
    originalTitle: '新神榜：杨戬',
    description:
      'A legendary Chinese god embarks on a dangerous journey filled with powerful enemies, divine mysteries and spectacular battles.',
    poster:
      'https://n.sinaimg.cn/sinakd20220823s/703/w1503h2400/20220823/4447-e28b1447da9f8949c4fed3359745428e.jpg',
    releaseYear: 2022,
    genre: ['Animation', 'Action', 'Fantasy', 'Adventure'],
    language: 'Chinese',
    country: 'China',
  },
];

export const featuredMovies = movies.filter(
  (movie) => movie.featured === true,
);

