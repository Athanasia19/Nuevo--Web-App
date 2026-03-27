import { useQuery } from "@tanstack/react-query";
import { userRecipes } from "../services/api/recipeApi";
import RecipeCard from "../components/card/RecipeCard";

const UserRecipePage = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["userRecipes"],
    queryFn: userRecipes,
  });

  const recipes = data && data.data;

  // console.log("user: ", recipes);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <p>Error: {error.message}</p>;
  }

  return (
    <div className="min-h-screen flex flex-col py-5 px-10">
      <h1 className="text-2xl font-bold">My Recipes</h1>
        {recipes.length > 0 ? (
        <div className="flex flex-row flex-wrap items-center justify-center sm:justify-start gap-5 py-5">
          <RecipeCard recipes={recipes} />
        </div>
      ) : (
        <div className="flex items-center justify-center">
          <p className="text-gray-600">
            You have not created your recipes yet.
          </p>
        </div>
      )}
    </div>
  );
};

export default UserRecipePage;
