import { useEffect, useRef } from "react";
import { FlatList, NativeScrollEvent, NativeSyntheticEvent, Text, View } from "react-native";
import { MovieEntity } from "../../../core/entities/movie.entity";
import MoviePoster from "./MoviePoster";

interface Props {
  title?: string;
  movies: MovieEntity[];
  className?: string;
  loadNextPage?: () => void;
}

const MovieHorizontalList = ({ title, movies, className, loadNextPage }: Props) => {
  const isLoading = useRef(false);

  useEffect(() => {
    setTimeout(() => {
      isLoading.current = false;
    }, 200);
  }, [movies]);

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (isLoading.current) return;

    const { contentOffset, layoutMeasurement, contentSize } = event.nativeEvent;
    const isEndReached = contentOffset.x + layoutMeasurement.width + 600 >= contentSize.width;

    if (!isEndReached) return;

    isLoading.current = true;

    // TODO:
    console.log("Cargar siguientes películas");
    loadNextPage && loadNextPage();

    isLoading.current = false;
  };

  return (
    <View className={className}>
      {title && (
        <View className="mb-3 flex-row items-center px-5">
          <View className="mr-2 h-5 w-1 rounded-full bg-[#f04452]" />
          <Text className="text-2xl font-extrabold tracking-tight text-slate-950">
            {title}
          </Text>
        </View>
      )}
      <FlatList
        horizontal
        data={movies}
        showsHorizontalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ width: 10 }} />}
        keyExtractor={(item, i) => `${item.id}-${i}`}
        renderItem={({ item }) => <MoviePoster id={item.id} poster={item.poster} smallPoster />}
        onScroll={onScroll}
      />
    </View>
  );
};

export default MovieHorizontalList;
