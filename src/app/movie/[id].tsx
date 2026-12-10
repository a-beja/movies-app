import { useLocalSearchParams } from "expo-router";
import { ActivityIndicator, Text, View } from "react-native";
import { useMovie } from "../../../presentation/hooks/useMovie";

const MovieScreen = () => {
  const { id } = useLocalSearchParams();
  const { movieQuery } = useMovie(+id);

  if (movieQuery.isLoading) {
    return (
      <View className="flex flex-1 justify-center items-center">
        <Text className="mb-4">Espere por favor</Text>
        <ActivityIndicator color="purple" size={30} />
      </View>
    );
  }

  return (
    <View>
      <Text>MovieScreen</Text>
      <Text>MovieScreen</Text>
      <Text>MovieScreen</Text>
      <Text>MovieScreen</Text>
      <Text>MovieScreen</Text>
      <Text>MovieScreen</Text>
      <Text>MovieScreen</Text>
      <Text>MovieScreen</Text>
      <Text>MovieScreen</Text>
    </View>
  );
};

export default MovieScreen;
