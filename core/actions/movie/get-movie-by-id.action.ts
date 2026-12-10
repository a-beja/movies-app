import { MovieDBMovieResponse } from "../../../infraestructure/interfaces/moviedb-movie.response";
import { movieApi } from "../api/movie-api";

export const getMovieByIdAction = async (id: number) => {
  try {
    const { data } = await movieApi.get<MovieDBMovieResponse>(`/${id}`);
    console.log(data);

    return data;
  } catch (error) {
    console.log(error);
    throw "Cannot load now playing movies";
  }
};
