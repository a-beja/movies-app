import { MovieDetailsEntity } from "../../core/entities/movie-details.entity";
import { MovieEntity } from "../../core/entities/movie.entity";
import { MovieDetailsResponse } from "../interfaces/movie-details.response";
import { Result } from "../interfaces/movie.response";

export class MovieMapper {
  static toMovieEntity = (movie: Result): MovieEntity => {
    return {
      id: movie.id,
      title: movie.title,
      description: movie.overview,
      releaseDate: movie.release_date
        ? new Date(movie.release_date)
        : undefined,
      poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      backdrop: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`,
      rating: movie.vote_average,
    };
  };

  static toMovieDetailsEntity = (
    movie: MovieDetailsResponse,
  ): MovieDetailsEntity => {
    return {
      id: movie.id,
      title: movie.title,
      description: movie.overview,
      releaseDate: movie.release_date
        ? new Date(movie.release_date)
        : undefined,
      poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      backdrop: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`,
      rating: movie.vote_average,
      budget: movie.budget,
      duration: movie.runtime,
      genres: movie.genres.map((g) => g.name),
      originalTitle: movie.original_title,
      productionCompanies: movie.production_companies.map((c) => c.name),
    };
  };
}
