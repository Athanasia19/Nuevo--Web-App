import RecipeCard from "../components/card/RecipeCard"
import useFavorites from "../hooks/Recipe/useFavorites";

const RecipeFavoritePage = () => {
   const { data: getFavorites } = useFavorites();

   return (
      <div className="min-h-screen flex flex-col py-5 px-10">
         <h1 className="text-2xl font-bold">Your Favorite Recipes</h1>
         <div className="flex flex-row flex-wrap items-center justify-center sm:justify-start gap-5 py-5">
            <RecipeCard recipes={getFavorites} />
         </div>
      </div>
   );
}

export default RecipeFavoritePage;
