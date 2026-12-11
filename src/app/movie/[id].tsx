import { useLocalSearchParams } from "expo-router";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import CastCard from "../../../presentation/components/cast/CastCard";
import MovieDescription from "../../../presentation/components/movie/MovieDescription";
import MovieHeader from "../../../presentation/components/movie/MovieHeader";
import { useCast } from "../../../presentation/hooks/useCast";
import { useMovie } from "../../../presentation/hooks/useMovie";

const MovieScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { movieQuery } = useMovie(+id);
  const { castQuery } = useCast(+id);

  if (movieQuery.isLoading || !movieQuery.data) {
    return (
      <View className="flex flex-1 justify-center items-center">
        <Text className="mb-4">Espere por favor</Text>
        <ActivityIndicator color="purple" size={30} />
      </View>
    );
  }

  return (
    <ScrollView className="bg-neutral-100">
      <MovieHeader
        originalTitle={movieQuery.data.originalTitle}
        poster={movieQuery.data.poster}
        title={movieQuery.data.title}
      />

      <MovieDescription movie={movieQuery.data} />

      {/* Movie Cast */}
      <CastCard actor={castQuery.data ?? []} />
    </ScrollView>
  );
};
export default MovieScreen;
