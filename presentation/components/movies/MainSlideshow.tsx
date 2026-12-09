import { useWindowDimensions, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Carousel } from "react-native-reanimated-carousel";
import { Movie } from "../../../infraestructure/interfaces/movie.interface";
import MoviePoster from "./MoviePoster";

interface Props {
  movies: Movie[];
}

const MainSlideshow = ({ movies }: Props) => {
  const width = useWindowDimensions().width;

  return (
    <GestureHandlerRootView>
      <View className="h-[250px] w-full">
        <Carousel
          data={movies}
          renderItem={({ item }) => (
            <MoviePoster id={item.id} poster={item.poster} />
          )}
          style={{
            width,
            height: 250,
            justifyContent: "center",
            alignItems: "center",
          }}
          layout={{ type: "parallax" }}
          defaultIndex={1}
        />
      </View>
    </GestureHandlerRootView>
  );
};

export default MainSlideshow;
