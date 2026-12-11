import { MovieResponse } from "../../../infraestructure/interfaces/movie.response";
import { MovieMapper } from "../../../infraestructure/mappers/movie.mapper";
import { movieApi } from "../api/movie-api";

export const upcomingAction = async () => {
  try {
    const { data } = await movieApi.get<MovieResponse>("/upcoming");
    // console.log(JSON.stringify(data, null, 2));

    // const movies = data.results.map((map) => MovieMapper.fromTheMovieDBToMovie(map) );
    const movies = data.results.map(MovieMapper.toMovieEntity);
    // console.log(JSON.stringify(movies, null, 2));

    return movies;
  } catch (error) {
    console.log(error);
    throw "Cannot load now playing movies";
  }
};
