import { CastResponse } from "../../../infraestructure/interfaces/movie-cast.response";
import { CastMapper } from "../../../infraestructure/mappers/cast.mapper";
import { movieApi } from "../api/movie-api";

export const getMovieActors = async (id: number) => {
  try {
    const { data } = await movieApi.get<CastResponse>(`/${id}/credits`);

    return data.cast.map(CastMapper.toCastEntity);
  } catch (error) {
    console.log(error);
    throw "Cannot load now playing movies";
  }
};
