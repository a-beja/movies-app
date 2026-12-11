import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MainSlideshow from "../../../presentation/components/movies/MainSlideshow";
import MovieHorizontalList from "../../../presentation/components/movies/MovieHorizontalList";
import { useMovies } from "../../../presentation/hooks/useMovies";

const HomeScreen = () => {
  const safeArea = useSafeAreaInsets();
  const { nowPlayingQuery, popularQuery, topRatedQuery, upcomingQuery } = useMovies();

  if (nowPlayingQuery.isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-[#f4f5f7]">
        <ActivityIndicator color="#f04452" size={40} />
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-[#f4f5f7]">
      <View style={{ paddingTop: safeArea.top, paddingBottom: safeArea.bottom + 24 }}>
        <View className="mb-1 px-5 pt-4">
          <View className="mb-2 flex-row items-center">
            <View className="mr-2 h-2 w-2 rounded-full bg-[#f04452]" />
            <Text className="text-xs font-bold tracking-[2px] text-[#f04452]">
              YOUR MOVIE DESTINATION
            </Text>
          </View>
          <Text className="text-4xl font-extrabold tracking-tight text-slate-950">
            Movies App
          </Text>
          <Text className="mt-1 text-base text-slate-500">
            Find your next favorite movie.
          </Text>
        </View>
        <Text className="mb-1 mt-5 px-5 text-lg font-bold text-slate-900">
          Now showing
        </Text>
        <MainSlideshow movies={nowPlayingQuery.data ?? []} />
        <MovieHorizontalList
          title="Popular Movies"
          movies={popularQuery.data ?? []}
          className="mb-7"
        />
        <MovieHorizontalList
          title="Top Rated Movies"
          movies={topRatedQuery.data?.pages.flat() ?? []}
          className="mb-7"
          loadNextPage={topRatedQuery.fetchNextPage}
        />
        <MovieHorizontalList
          title="Upcoming Movies"
          movies={upcomingQuery.data ?? []}
          className="mb-2"
        />
      </View>
    </ScrollView>
  );
};

export default HomeScreen;
