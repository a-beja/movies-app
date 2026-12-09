import { MovieDBMoviesResponse } from "../../../infraestructure/interfaces/moviedb-response";
import { MovieMapper } from "../../../infraestructure/mappers/movie.mapper";
import { movieApi } from "../api/movie-api";

interface Options {
  page?: number;
  limit?: number;
}

export const topRatedAction = async ({ page = 1, limit = 10 }: Options) => {
  try {
    const { data } = await movieApi.get<MovieDBMoviesResponse>("/top_rated", {
      params: {
        page: page,
      },
    });
    // console.log(JSON.stringify(data, null, 2));

    // const movies = data.results.map((map) => MovieMapper.fromTheMovieDBToMovie(map) );
    const movies = data.results.map(MovieMapper.fromTheMovieDBToMovie);
    // console.log(JSON.stringify(movies, null, 2));

    return movies;
  } catch (error) {
    console.log(error);
    throw "Cannot load now playing movies";
  }
};
