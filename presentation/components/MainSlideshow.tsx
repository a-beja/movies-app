import { Text, View } from "react-native";
import { Carousel } from "react-native-reanimated-carousel";
import { Movie } from "../../infraestructure/interfaces/movie.interface";

interface Props {
  movies: Movie[];
}

const MainSlideshow = ({ movies }: Props) => {
  return (
    <View className="h-[250px] w-full">
      <Carousel
        data={movies}
        renderItem={({ item }) => <Text>{item.title}</Text>}
      />
    </View>
  );
};

export default MainSlideshow;
