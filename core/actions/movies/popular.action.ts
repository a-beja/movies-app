import { MovieResponse } from "../../../infraestructure/interfaces/movie.response";
import { MovieMapper } from "../../../infraestructure/mappers/movie.mapper";
import { movieApi } from "../api/movie-api";

export const popularAction = async () => {
  try {
    const { data } = await movieApi.get<MovieResponse>("/popular");

    const movies = data.results.map(MovieMapper.toMovieEntity);
    return movies;
  } catch (error) {
    console.log(error);
    throw "Cannot load now playing movies";
  }
};
