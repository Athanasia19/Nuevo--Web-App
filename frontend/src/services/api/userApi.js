import { axiosApi } from "./axiosApi";

export const userLogin = async (formData) => {
   try {
      const res = await axiosApi.post("/auth/login", formData, {
         headers: {
            "Content-Type": "application/json",
         },
      });
      return res.data;
   } catch (error) {
      if (error.response?.status === 401) {
         error.message = "Invalid credentials";
      }
      throw error;
   }
};

export const userRegister = async (formData) => {
   try {
      const res = await axiosApi.post("/auth/register", formData, {
         headers: {
            "Content-Type": "application/json",
         },
      });
      return res.data;
   } catch (error) {
      if (error.response?.status === 401) {
         error.message = "Invalid credentials";
      }
      throw error;
   }
};

