import { useWindowDimensions, View } from "react-native";
import { Carousel } from "react-native-reanimated-carousel";
import { MovieResponse } from "../../../infraestructure/interfaces/movie.response";
import MoviePoster from "./MoviePoster";

interface Props {
  movies: MovieResponse[];
}

const MainSlideshow = ({ movies }: Props) => {
  const width = useWindowDimensions().width;

  return (
    <View className="h-[250px] w-full">
      <Carousel
        data={movies}
        itemSize={200}
        renderItem={({ item }) => (
          <MoviePoster id={item.id} poster={item.poster} />
        )}
        style={{
          width,
          height: 250,
          justifyContent: "center",
          alignItems: "center",
        }}
        layout={{ type: "parallax", scale: 0.9, offset: 65 }}
        defaultIndex={1}
      />
    </View>
  );
};

export default MainSlideshow;
