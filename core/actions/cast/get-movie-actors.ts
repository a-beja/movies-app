import { MovieMapper } from "../../../infraestructure/mappers/movie.mapper";
import { CastEntity } from "../../entities/cast.entity";
import { movieApi } from "../api/movie-api";

export const getMovieActors = async (id: number) => {
  try {
    const { data } = await movieApi.get<CastEntity>(`/${id}/credits`);

    console.log("Película - HTTP cargada");

    return MovieMapper.toMovieDetailsEntity(data);
  } catch (error) {
    console.log(error);
    throw "Cannot load now playing movies";
  }
};
