import { Routes, Route } from "react-router-dom";
// import PrivateRoutes from "./PrivateRoutes";
import MainLayout from "../layouts/MainLayout";
import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";
import StatusPage from "../pages/StatusPage";
import HomePage from "../pages/HomePage";

const MainRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      {/* <Route element={<PrivateRoutes />}> */}
      <Route element={<MainLayout />}>
        <Route path="/home" element={<HomePage />} />      
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="access-denied" element={<StatusPage status={403} />} />
      </Route>
      {/* </Route> */}
      <Route path="*" element={<StatusPage status={404} />} />
    </Routes>
  );
};

export default MainRoutes;
