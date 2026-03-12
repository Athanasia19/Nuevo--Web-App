import { useState } from "react";
import { Link } from "react-router-dom";
import image from "../../assets/images/Nuevo_1.png";
import useAuth from "../../hooks/Auth/useAuth";
import { IoPersonCircleSharp } from "react-icons/io5";
import RecipeButton from "../button/RecipeButton";

const Header = () => {
  const { data: userProfile } = useAuth();
  const [open, setOpen] = useState(false);

  const handleModal = (e) => {
    e.preventDefault();

    if (!open) {
      setOpen(true)
    } else {
      setOpen(false)
    }
  };

  return (
    <>
      <div className="flex flex-row items-center justify-between px-5 py-3 border-b">
        <Link
          to="/"
          className="flex flex-row items-center justify-between gap-2">
          <img src={image} alt="Nuevo Logo" className="h-10 w-10" />
          <h1 className="text-2xl font-bold">Nuevo</h1>
        </Link>
        <div className="flex flex-row items-center gap-7">
          <nav>
            <ul className="flex flex-row items-center gap-5">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/favorite">Favorites</Link>
              </li>
              <li>
                <button
                  className="bg-black text-white py-2 px-4 rounded-3xl">
                  Add Recipe
                </button>
              </li>
            </ul>
          </nav>
          <div>
            <RecipeButton onClick={handleModal}>
              <IoPersonCircleSharp className="h-12 w-12" />
            </RecipeButton>
          </div>
        </div>
      </div>
      {
        open &&
        <div className="absolute right-0 w-[10vw] p-2 z-10 items-center justify-end shadow-md drop-shadow-md">
          <p className="text-xs">Username: @{userProfile.username}</p>
        </div>
      }
    </>
  );
};

export default Header;
