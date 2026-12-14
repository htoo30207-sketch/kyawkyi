
export interface Movie {
  id: string;
  title: string;
  originalTitle?: string;
  description: string;
  poster: string;
  backdrop?: string;
  releaseYear: number;
  genre: string[];
  duration?: string;
  rating?: number;
  language?: string;
  country?: string;
  videoUrl?: string;
  trailerUrl?: string;
  featured?: boolean;
  createdAt?: string;
}

export interface MovieCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface MovieFilter {
  search: string;
  genre: string;
  year: number | null;
  sortBy: 'latest' | 'rating' | 'title';
}
