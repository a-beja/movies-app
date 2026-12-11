import { useQuery } from "@tanstack/react-query";
import { getMovieActors } from "../../core/actions/cast/get-movie-actors.actions";

export const useCast = (id: number) => {
  const castQuery = useQuery({
    queryKey: ["actor", id],
    queryFn: () => getMovieActors(id),
    staleTime: 1000 * 60 * 60 * 24,
  });

  return {
    castQuery,
  };
};
