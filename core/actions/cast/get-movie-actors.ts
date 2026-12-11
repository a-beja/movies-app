import { CastMapper } from "../../../infraestructure/mappers/cast.mapper";
import { CastEntity } from "../../entities/cast.entity";
import { movieApi } from "../api/movie-api";

export const getMovieActors = async (id: number) => {
  try {
    const { data } = await movieApi.get<CastEntity>(`/${id}/credits`);

    return CastMapper.toCastEntity(data);
  } catch (error) {
    console.log(error);
    throw "Cannot load now playing movies";
  }
};
