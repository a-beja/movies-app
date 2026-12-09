import { Image, Pressable } from "react-native";

interface Props {
  id: number;
  poster: string;
  smallPoster?: boolean;
}

const MoviePoster = ({ id, poster, smallPoster = false }: Props) => {
  return (
    <Pressable>
      <Image
        source={{ uri: poster }}
        className="shadow-lg w-full h-full"
        style={{
          width: smallPoster ? 85 : 150,
          height: smallPoster ? 130 : 250,
          borderRadius: 16,
        }}
        resizeMode="cover"
      />
    </Pressable>
  );
};

export default MoviePoster;
