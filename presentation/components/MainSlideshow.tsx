import { Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Carousel } from "react-native-reanimated-carousel";
import { Movie } from "../../infraestructure/interfaces/movie.interface";

interface Props {
  movies: Movie[];
}

const MainSlideshow = ({ movies }: Props) => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View className="h-[250px] w-full">
        <Carousel
          style={{ width: 200, height: 350 }}
          data={movies}
          renderItem={({ item }) => <Text>{item.title}</Text>}
        />
      </View>
    </GestureHandlerRootView>
  );
};

export default MainSlideshow;
