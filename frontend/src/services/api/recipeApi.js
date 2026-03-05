import { axiosApi } from "./axiosApi";
import useAuth from "../../hooks/Auth/useAuth";
//GET ACCESS TOKEN IN LOCAL STORAGE
const token = localStorage.getItem("token");


export const getAllRecipes = async () => {
   try {
      const res = await axiosApi.get("/recipe/get-all",  {
         headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
         },
      });

      console.log(res.data);

      return res.data.data;
   } catch (error) {
      if (error.response?.status === 401) {
         error.message = "Invalid credentials";
      }
      throw error;
   }
}
