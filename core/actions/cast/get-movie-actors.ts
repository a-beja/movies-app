import { MovieDetailsResponse } from "../../../infraestructure/interfaces/movie-details.response";
import { MovieMapper } from "../../../infraestructure/mappers/movie.mapper";
import { movieApi } from "../api/movie-api";

export const getMovieActors = async (id: number) => {
  try {
    const { data } = await movieApi.get<MovieDetailsResponse>(`/${id}/credits`);

    console.log("Película - HTTP cargada");

    return MovieMapper.toMovieDetailsEntity(data);
  } catch (error) {
    console.log(error);
    throw "Cannot load now playing movies";
  }
};
