import { MoviesEntity } from "./movies.entity";

export interface MovieEntity extends MoviesEntity {
  genres: string[];
  duration: number;
  budget: number;
  originalTitle: string;
  productionCompanies: string[];
}
