import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toggleFavorite } from "../../services/api/recipeApi";

export const useAddFavorite = (options) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: ["addFavorite"],
      mutationFn: (toggleFavorite),
      onSuccess: (data) => {
         queryClient.invalidateQueries({ queryKey: ["getFavorites"] });
         options.onSuccess?.(data);
      },
      onError: (error) => {
         options.onError?.(error);
      },
   })
};


