import { CastEntity } from "../../core/entities/cast.entity";
import { Result } from "../interfaces/movie-cast.response";

const IMG_URL = "https://image.tmdb.org/t/p/w500";
const NO_IMG_URL = "https://i.stack.imgur.com/l60Hf.png";

export class CastMapper {
  static toCastEntity = (actor: Result): CastEntity => {
    return {
      id: actor.id,
      name: actor.name,
      character: actor.character,
      avatar: actor.profile_path ? `${IMG_URL}${actor.profile_path}` : `${NO_IMG_URL}`,
    };
  };
}
