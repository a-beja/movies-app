import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { nowPlayingAction } from "../../core/actions/movies/now-playing.action";
import { popularAction } from "../../core/actions/movies/popular.action";
import { topRatedAction } from "../../core/actions/movies/top-rated.action";
import { upcomingAction } from "../../core/actions/movies/upcoming.action";

const ONE_DAY = 1000 * 60 * 60 * 24;

export const useMovies = () => {
  const nowPlayingQuery = useQuery({
    queryKey: ["movies", "nowPlaying"],
    queryFn: nowPlayingAction,
    staleTime: ONE_DAY, // fresh for 24h
  });

  const popularQuery = useQuery({
    queryKey: ["movies", "popular"],
    queryFn: popularAction,
    staleTime: ONE_DAY, // fresh for 24h
  });

  const topRatedQuery = useInfiniteQuery({
    initialPageParam: 1,
    queryKey: ["movies", "topRated"],
    queryFn: ({ pageParam }) => {
      console.log(pageParam);
      return topRatedAction({ page: pageParam });
    },
    staleTime: ONE_DAY, // fresh for 24h
    getNextPageParam: (lastPage, pages) => pages.length + 1,
  });

  const upcomingQuery = useQuery({
    queryKey: ["movies", "upcoming"],
    queryFn: upcomingAction,
    staleTime: ONE_DAY, // fresh for 24h
  });

  return {
    nowPlayingQuery,
    popularQuery,
    topRatedQuery,
    upcomingQuery,
  };
};
