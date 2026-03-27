import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import useAuth from "../hooks/Auth/useAuth";
import StatusPage from "../pages/StatusPage";

const PrivateRoutes = () => {
  const { data: userProfile, isLoading, isError } = useAuth();
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    if (userProfile && token) {
      navigate("/");
    }
    else {
      navigate("/login");
    }
  }, [userProfile, token]);

  if (isLoading) {
    return (
      <div>
        <DotLottieReact
          src="https://lottie.host/b7ff39b0-f07d-4a61-8cfc-af6151210cf1/Ew9N7SSX9n.lottie"
          loop
          autoplay
        />
      </div>
    )
  }

  // if (isError) {
  //   return (
  //     <StatusPage />
  //   )
  // }

  if (token && userProfile) {
    return (
      <Outlet />
    )
  }
};

export default PrivateRoutes;
