import { useState } from "react";
import { Link } from "react-router-dom";
import image from "../../assets/images/Nuevo_1.png";
import useAuth from "../../hooks/Auth/useAuth";
import { IoPersonCircleSharp } from "react-icons/io5";
import RecipeButton from "../button/RecipeButton";
import { CiLogout, CiUser, CiSettings, CiMemoPad } from "react-icons/ci";
import { userLogout } from "../../services/api/userApi";

const Header = () => {
  const { data: userProfile } = useAuth();
  const [open, setOpen] = useState(false);

  const handleModal = (e) => {
    e.preventDefault();

    if (!open) {
      setOpen(true);
    } else {
      setOpen(false);
    }
  };

  return (
    <>
      <div className="flex flex-row items-center justify-between px-5 py-3 border-b">
        <Link
          to="/"
          className="flex flex-row items-center justify-between gap-2"
        >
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
                <button className="bg-black text-white py-2 px-4 rounded-3xl">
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
      {open && (
        <div className="absolute right-5 w-[14vw] p-2 z-10 items-center justify-end shadow-md drop-shadow-md">
          {/* <p className="text-xs p-2">@{userProfile.username}</p>
          <hr /> */}
          <nav className="flex flex-col items-center justify-center">
            <ul className="space-y-2 py-2">
              <li className="flex flex-row items-center gap-2 text-sm ">
                <CiUser className="w-5 h-5" />
                <Link>Profile</Link>
              </li>
              <li className="flex flex-row items-center gap-2 text-sm ">
                <CiMemoPad className="w-5 h-5" />
                <Link to="/my-recipe">My Recipes</Link>
              </li>
              <li className="flex flex-row items-center gap-2 text-sm ">
                <CiSettings className="w-5 h-5" />
                <Link>Settings</Link>
              </li> 
              <hr className="text-gray-500" />
              <li>
                <button
                  onClick={() => userLogout()}
                  className="flex flex-row items-center gap-2 text-sm "
                >
                  <CiLogout className="w-5 h-5" />
                  <Link>Logout</Link>
                </button>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </>
  );
};

export default Header;
