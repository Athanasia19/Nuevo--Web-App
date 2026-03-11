import { useQuery } from "@tanstack/react-query";
import { getFavorites } from "../../services/api/recipeApi";

const useFavorites = () => {
   return useQuery({
      queryKey: ["getFavorites"],
      queryFn: () => getFavorites(),
      placeholderData: []
   });
}

export default useFavorites;
