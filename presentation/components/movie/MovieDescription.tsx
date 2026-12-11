import { Text, View } from "react-native";
import { Formatter } from "../../../config/helpers/formatter";
import { MovieDetailsEntity } from "../../../core/entities/movie-details.entity";

interface Props {
  movie: MovieDetailsEntity;
}

const MovieDescription = ({ movie }: Props) => {
  return (
    <View className="mx-5 mt-1 pb-8">
      <View className="flex flex-row">
        <Text className="text-base">{movie.rating}</Text>
        <Text className="text-base"> - {movie.genres.join(", ")}</Text>
      </View>

      <Text className="font-bold mt-2 text-xl">Historia</Text>
      <Text className="text-base leading-5">{movie.description}</Text>

      <Text className="font-bold mt-2 text-xl">Presupuesto</Text>
      <Text className="text-base">{Formatter.currency(movie.budget)}</Text>
    </View>
  );
};
export default MovieDescription;
