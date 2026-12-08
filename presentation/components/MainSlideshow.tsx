import { Text, View } from "react-native";
import { Movie } from "../../infraestructure/interfaces/movie.interface";

interface Props {
  movies: Movie[];
}

const MainSlideshow = ({ movies }: Props) => {
  return (
    <View>
      <Text>MainSlideshow</Text>
    </View>
  );
};

export default MainSlideshow;
