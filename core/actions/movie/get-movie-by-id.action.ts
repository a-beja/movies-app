import { MovieDBMovieResponse } from "../../../infraestructure/interfaces/moviedb-movie.response";
import { MovieMapper } from "../../../infraestructure/mappers/movie.mapper";
import { movieApi } from "../api/movie-api";

export const getMovieByIdAction = async (id: number) => {
  try {
    const { data } = await movieApi.get<MovieDBMovieResponse>(`/${id}`);

    console.log("Película - HTTP cargada");

    return MovieMapper.fromTheMovieDBToCompleteMovie(data);
  } catch (error) {
    console.log(error);
    throw "Cannot load now playing movies";
  }
};
