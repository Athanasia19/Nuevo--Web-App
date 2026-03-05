import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLogin } from "../hooks/Auth/useLogin";
import { UserContext } from "../store/context/UserProvider";
import useAuth from "../hooks/Auth/useAuth";

const LoginPage = () => {
  const navigate = useNavigate();
  const { setAuth, setToken } = useContext(UserContext);
  const [formData, setFormData] = useState({
    username: "",
    password: ""
  })

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  // console.log(formData);
  const { mutate: userLogin } = useLogin({
    onSuccess: (data) => {
      console.log("Login success payload:", data);
      if (data?.success) {
        setAuth(data.data.user.user_id);
        setToken(data.data.accessToken);
      }
    },
    onError: (error) => {
      console.log("Login error:", {
        status: error?.response?.status,
        data: error?.response?.data,
        message: error?.message,
      });
    },
  })

  const handleSubmit = (e) => {
    e.preventDefault();

    userLogin(formData);

    console.log("Submitted: ", formData);
  };
  return (
    <div className="relative min-h-screen flex items-center justify-center px-5  gap-10 sm:gap-20 bg-[#F7FBFE]">
      <div className="w-[60vw] sm:w-[40vw] h-[70vh] flex flex-col px-5 sm:px-20 space-y-6 z-10 rounded-lg">
        <div className="flex flex-row items-center justify-center pb-5">
          <h1 className="font-bold text-2xl">LOGIN</h1>
        </div>
        <form className="flex flex-col items-stretch justify-center space-y-5">
          <div className="flex flex-col w-full space-y-1 ">
            <label className="font-medium">Username:</label>
            <input
              name="username"
              type="text"
              onChange={handleChange}
              className="bg-[#f4f6f8] p-2 border border-[#8E8E8E] rounded-sm outline-none"
              required
            />
          </div>
          <div className="flex flex-col w-full space-y-1">
            <label className="font-medium">Password:</label>
            <input
              name="password"
              type="password"
              onChange={handleChange}
              className="bg-[#f4f6f8] p-2 border border-[#8E8E8E] rounded-sm outline-none"
              required
            />
          </div>
          <div className="flex items-center justify-end">
            <p className="text-sm">Forget Password?</p>
          </div>
          <div className="flex items-center justify-center">
            <button
              type="submit"
              onClick={handleSubmit}
              className="w-[20vw] sm:w-[10vw] bg-black py-2 text-white text-sm sm:text-lg font-normal text-center rounded-4xl">
              Login
            </button>
          </div>
        </form>

        <p className="text-sm">
          Not registered yet?
          <Link to="/register"
            className="text-blue-700 focus:text-violet-600 font-semibold pl-2">
            Create an Account
          </Link>
        </p>
      </div>
      <div className="hidden sm:flex">
        <img
          src="https://images.pexels.com/photos/1055272/pexels-photo-1055272.jpeg"
          alt="Cupcake"
          className="h-[70vh] rounded-tl-[200px] object-cover" />
      </div>
    </div>
  );
};

export default LoginPage;
