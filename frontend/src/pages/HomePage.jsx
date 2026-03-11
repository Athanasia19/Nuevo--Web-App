import RecipeCard from "../components/card/RecipeCard";
import useRecipes from "../hooks/Recipe/useRecipes";

const Home = () => {
  const { data: getAllRecipes } = useRecipes();

  // console.log("Recipes: ", getAllRecipes);
  return (
    <div className="min-h-screen flex flex-col py-5 px-10">
      <h1 className="text-2xl font-bold">Recipe List</h1>
      <div className="flex flex-row flex-wrap items-center justify-center sm:justify-start gap-5 py-5">
        <RecipeCard recipes={getAllRecipes} />
      </div>
    </div>
  );
};

export default Home;
