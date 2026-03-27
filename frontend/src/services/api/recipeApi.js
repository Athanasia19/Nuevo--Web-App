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

      // console.log(res.data);

      return res.data.data;
   } catch (error) {
      if (error.response?.status === 401) {
         error.message = "Invalid credentials";
      }
      throw error;
   }
}

export const getFavorites = async () => {
   try {
      const res = await axiosApi.get("/recipe/get-favorites", {
         headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
         },
      });

      // console.log(res.data);

      return res.data.data;
   } catch (error) {
      if (error.response?.status === 401) {
         error.message = "Invalid credentials";
      }
      throw error;
   }
}

export const toggleFavorite = async (id) => {
   try {
      const res = await axiosApi.post("/recipe/add-favorites", id, {
         headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
         },
      });

      console.log(res.data);

      return res.data;
   } catch (error) {
      if (error.response?.status === 401) {
         error.message = "Invalid credentials";
      }
      throw error;
   }
}

export const userRecipes = async () => {
   try {
      const res = await axiosApi.get("/recipe/user/get-all", {
         headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
         },
      });

      // console.log(res.data);

      return res.data;
   } catch (error) {
      if (error.response?.status === 401) {
         error.message = "Invalid credentials";
      }
      throw error;
   }
}
