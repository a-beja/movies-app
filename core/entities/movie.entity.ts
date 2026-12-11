export interface MoviesEntity {
  id: number;
  title: string;
  description: string;
  releaseDate?: Date;
  rating?: number;
  poster: string;
  backdrop: string;
}

export interface MovieEntity extends MoviesEntity {
  genres: string[];
  duration: number;
  budget: number;
  originalTitle: string;
  productionCompanies: string[];
}
