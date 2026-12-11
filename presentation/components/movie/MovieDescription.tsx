import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";
import { Formatter } from "../../../config/helpers/formatter";
import { MovieDetailsEntity } from "../../../core/entities/movie-details.entity";

interface Props {
  movie: MovieDetailsEntity;
}

const MovieDescription = ({ movie }: Props) => {
  return (
    <View className="mx-5 mt-3 pb-8">
      <View className="flex-row flex-wrap items-center gap-2">
        <View className="flex-row items-center rounded-full bg-amber-100 px-3 py-1">
          <Ionicons name="star" size={14} color="#b45309" />
          <Text className="ml-1 text-sm font-bold text-amber-800">
            {movie.rating?.toFixed(1) ?? "N/A"}
          </Text>
        </View>
        {movie.genres.map((genre) => (
          <View key={genre} className="rounded-full bg-neutral-200 px-3 py-1">
            <Text className="text-sm text-neutral-700">{genre}</Text>
          </View>
        ))}
      </View>

      <Text className="mt-5 text-xl font-bold text-neutral-900">Historia</Text>
      <Text className="mt-1 text-base leading-6 text-neutral-700">{movie.description}</Text>

      <View className="mt-5 rounded-2xl bg-white p-4 shadow-sm">
        <Text className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
          Presupuesto
        </Text>
        <Text className="mt-1 text-lg font-bold text-neutral-900">
          {Formatter.currency(movie.budget)}
        </Text>
      </View>
    </View>
  );
};
export default MovieDescription;
