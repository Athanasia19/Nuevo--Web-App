import { axiosApi } from "./axiosApi";

// USER LOGIN
export const userLogin = async (formData) => {
   try {
      const res = await axiosApi.post("/auth/login", formData, {
         headers: {
            "Content-Type": "application/json",
         },
      });

      localStorage.setItem("token", res.data.data.accessToken);

      return res.data;
   } catch (error) {
      if (error.response?.status === 401) {
         error.message = "Invalid credentials";
      }
      throw error;
   }
};

// USER REGISTER
export const userRegister = async (formData) => {
   try {
      const res = await axiosApi.post("/auth/register", formData, {
         headers: {
            "Content-Type": "application/json",
         },
         withCredentials: true

      });
      return res.data;
   } catch (error) {
      if (error.response?.status === 401) {
         error.message = "Invalid credentials";
      }
      throw error;
   }
};

// GET USER PROFILE
export const userProfile = async () => {
   try {
      const res = await axiosApi.get("/user/profile", {
         headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token") }`
         },
         withCredentials:true
      });
      return res.data.data;
   } catch (error) {
      if (error.response?.status === 401) {
         error.message = "Invalid credentials";
      }
      throw error;
   }
};

export const userLogout = async () => {
   localStorage.removeItem("token");
   // try {
   //    const res = await axiosApi.post("/auth/logout", {}, {
   //       headers: {
   //          "Content-Type": "application/json",
   //          "Authorization": `Bearer ${localStorage.getItem("token")}`
   //       },
   //       withCredentials: true
   //    });
   //    localStorage.removeItem("token");
   //    return res.data;
   // } catch (error) {
   //    if (error.response?.status === 401) {
   //       error.message = "Invalid credentials";
   //    }
   //    throw error;
   // }
};