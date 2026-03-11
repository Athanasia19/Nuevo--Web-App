import { useQuery } from "@tanstack/react-query";
import { getAllRecipes } from "../../services/api/recipeApi";
import { UserContext } from "../../store/context/UserProvider";
import { useContext } from "react";

const useRecipes = () => {
   const { auth } = useContext(UserContext);

   return useQuery({
      queryKey: ["getAllRecipes"],
      queryFn: () => getAllRecipes(auth),
      placeholderData: [],
   });
}

export default useRecipes;
