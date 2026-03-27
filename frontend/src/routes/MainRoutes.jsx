import { Routes, Route } from "react-router-dom";
import PrivateRoutes from "./PrivateRoutes";
import MainLayout from "../layouts/MainLayout";
import LoginPage from "../pages/LoginPage";
import StatusPage from "../pages/StatusPage";
import HomePage from "../pages/HomePage";
import RegisterPage from "../pages/RegisterPage";
import UserProvider from "../store/context/UserProvider";
import RecipeFavoritePage from "../pages/RecipeFavoritePage";
import UserRecipePage from "../pages/UserRecipePage";

const MainRoutes = () => {
  return (
    <UserProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route element={<PrivateRoutes />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/favorite" element={<RecipeFavoritePage />} />
            <Route path="/my-recipe" element={<UserRecipePage />}/>
            <Route path="access-denied" element={<StatusPage status={403} />} />
          </Route>
        </Route>
        <Route path="*" element={<StatusPage status={404} />} />
      </Routes>
    </UserProvider>

  );
};

export default MainRoutes;
