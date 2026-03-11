import { Link } from 'react-router-dom';
import { FaStar, FaRegStar, FaHeart, FaRegHeart } from "react-icons/fa6";
import RecipeButton from '../button/RecipeButton';
import { FiEdit2 } from "react-icons/fi";
import useAuth from '../../hooks/Auth/useAuth';
import useFavorites from '../../hooks/Recipe/useFavorites';
import { useAddFavorite } from '../../hooks/Recipe/useAddFavorite'

const RecipeCard = ({ recipes }) => {
    const { data: userProfile } = useAuth();
    const { data: getFavorites } = useFavorites();


    const { mutate: toggleFavorite } = useAddFavorite({
        onSuccess: (data) => {
            console.log("Add Favorite success payload:", data);
        },
        onError: (error) => {
            console.log("Add Favorite error:", {
                status: error?.response?.status,
                data: error?.response?.data,
                message: error?.message,
            });
        },
    })

    const handleFavorite = (id) => {
        const fav = { recipe_id: id };
        
        toggleFavorite(fav);
        console.log("Toggled Fav: ", fav);
    };

    return (
        <>
            {
                recipes &&
                recipes.map((recipe) => {
                    const favoriteRecipe = getFavorites.find((fav) => fav.recipe_id == recipe.recipe_id);

                    return (
                        <div key={recipe.recipe_id} className="w-60 bg-[#F7F7F7] p-3 shadow-md drop-shadow-md rounded-2xl">
                            {
                                recipe.username == userProfile.username &&
                                <div className="relative z-20">
                                    <RecipeButton
                                        style="absolute bg-[#F7F7F7] p-1.5 top-1.5 right-1.5 rounded-2xl"
                                    >
                                        <Link to={`/update/${recipe.recipe_id}`} state={recipe}>
                                            <FiEdit2 />
                                        </Link>
                                    </RecipeButton>
                                </div>
                            }
                            <img src={recipe.image_url} alt={recipe.title} className="w-60 h-35 object-cover rounded-xl" />
                            <div className="flex flex-row items-center justify-between pt-1">
                                <div className="flex flex-row items-center gap-2">
                                    <h2 className="font-bold">{recipe.title.substring(0, 10)}</h2>
                                    <div className="flex flex-row items-center justify-center">
                                        <FaStar className="text-yellow-400 fill w-3 h-3" />
                                        <FaStar className="text-yellow-400 fill w-3 h-3" />
                                        <FaStar className="text-yellow-400 fill w-3 h-3" />
                                        <FaStar className="text-yellow-400 fill w-3 h-3" />
                                        <FaRegStar className="text-yellow-400 fill w-3 h-3" />
                                    </div>
                                </div>
                                <div>
                                    <RecipeButton onClick={() => handleFavorite(recipe.recipe_id)}>
                                        {
                                            !favoriteRecipe ?
                                                <FaRegHeart />
                                                :
                                                <FaHeart className="text-red-600 fill" />
                                        }
                                    </RecipeButton>
                                </div>
                            </div>
                            <p className="text-[11px] text-[#575757] pb-2">By @{recipe.username}</p>
                            {
                                <p className="text-xs line-clamp-3">
                                    {recipe.description}
                                </p>
                            }
                            <div className="flex flex-row items-center justify-between pt-2">
                                <p className="text-xs text-[#575757]">{recipe.ingredients.length} Ingredients</p>
                                <RecipeButton style="bg-black text-white text-xs py-1 px-4 rounded-2xl">
                                    <Link to={`/${recipe.title.replace(/\s+/g, "-").toLowerCase()}`}>
                                        See More
                                    </Link>
                                </RecipeButton>
                            </div>
                        </div >
                    )
                })
            }
        </>
    );
}

export default RecipeCard;
