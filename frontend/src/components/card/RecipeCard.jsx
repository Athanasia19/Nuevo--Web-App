import { Link } from 'react-router-dom';
import { FaStar, FaRegStar, FaHeart, FaRegHeart } from "react-icons/fa6";
import RecipeButton from '../button/RecipeButton';
import { FiEdit2 } from "react-icons/fi";
import { FaKitchenSet } from "react-icons/fa6";
import { TbToolsKitchen3 } from "react-icons/tb";
import { PiCookingPotFill } from "react-icons/pi";
import { FaBowlFood } from "react-icons/fa6";
import { GiCoolSpices } from "react-icons/gi";

const RecipeCard = ({ recipes }) => {

    // const handleFavorite = (id) => {

    //     const datas = [...recipes];
    //     const index = datas.findIndex((data) => data.id === id);

    //     datas[index]['favorite'] = !datas[index]['favorite'];

    //     setRecipes(datas);
    // };

    // const handleDelete = (id) => {
    //     const deletedRecipe = recipes.filter(rec => rec.id != id);
    //     setRecipes(deletedRecipe);
    // };

    console.log(recipes);

    return (
        <>
            {
                recipes &&
                recipes.map((recipe) => {
                    return (
                        <div key={recipe.recipe_id} className="w-60 bg-[#F7F7F7] p-3 shadow-md drop-shadow-md rounded-2xl">

                            <div className="relative z-20">
                                <RecipeButton
                                    style="absolute bg-[#F7F7F7] p-1.5 top-1.5 right-1.5 rounded-2xl"
                                >
                                    <Link to={`/update/${recipe.recipe_id}`} state={recipe}>
                                        <FiEdit2 />
                                    </Link>
                                </RecipeButton>
                            </div>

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
                                <RecipeButton onClick={() => handleFavorite(recipe.recipe_id)}>
                                    {/* {
                                            recipe.favorite ? */}
                                    <FaHeart className="text-red-600 fill" />
                                    {/* :
                                                <FaRegHeart />
                                        } */}
                                </RecipeButton>
                            </div>
                            {/* <div className="flex flex-col gap-1">
                                <div className="flex flex-row flex-wrap items-center justify-between gap-2">
                                    <div className="flex flex-row items-center gap-2">
                                        <FaKitchenSet className=" text-[#575757] fill" />
                                        <p className="text-xs text-[#575757]">Preparation Time: {recipe.prep_time} mins</p>
                                    </div>
                                    <div className="flex flex-row items-center gap-2">
                                        <PiCookingPotFill className=" text-[#575757] fill" />
                                        <p className="text-xs text-[#575757]">Cook Time: {recipe.cook_time} mins</p>
                                    </div>
                                </div>
                                <div className="flex flex-row flex-wrap items-center justify-between gap-2">
                                    <div className="flex flex-row items-center gap-2">
                                        <TbToolsKitchen3 className="text-[#575757] fill" />
                                        <p className="text-xs text-[#575757]">Servings: {recipe.servings}</p>
                                    </div>
                                    <div className="flex flex-row items-center gap-2">
                                        <GiCoolSpices className="text-[#575757] fill" />
                                        <p className="text-xs text-[#575757]">Ingredients: {recipe.ingredients.length} items</p>
                                    </div>
                                </div>
                            </div> */}
                            <p className="text-[11px] text-[#575757] pb-2">By @{recipe.username}</p>
                            {<p className="text-xs line-clamp-3">
                                {recipe.description}
                            </p>}
                            <div className="flex flex-row items-center justify-between pt-2">
                                <p className="text-xs text-[#575757]">{recipe.ingredients.length} Ingredients</p>
                                <RecipeButton style="bg-black text-white text-xs py-1 px-4 rounded-2xl">
                                    <Link to={`/recipe/${recipe.title.replace(/\s+/g, "-").toLowerCase()}`}>
                                        See More
                                    </Link>
                                </RecipeButton>
                            </div>
                        </div >
                    )
                }) /* :
                    <div className='flex flex-row items-center justify-center'>
                        <p className="flex text-gray-600">No recipe data found.</p>
                    </div> */
            }
        </>
    );
}

export default RecipeCard;
