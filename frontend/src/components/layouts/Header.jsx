import { Link } from "react-router-dom";
import image from "../../assets/images/Nuevo_1.png"
const Header = () => {
  return (
    <>
      <div className="flex flex-row items-center justify-between px-5 py-3 border-b">
        <Link
          to="/home"
          className="flex flex-row items-center justify-between gap-2">
          <img src={image} alt="Nuevo Logo" className="h-10 w-10" />
          <h1 className="text-2xl font-bold">Nuevo</h1>
        </Link>
        <nav>
          <ul className="flex flex-row items-center gap-5">
            <li>
              <Link to="/home">Home</Link>
            </li>
            <li>
              <Link>Favorites</Link>
            </li>
            <li>
              <button
                className="bg-black text-white py-2 px-4 rounded-3xl">
                Add Recipe
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
};

export default Header;
