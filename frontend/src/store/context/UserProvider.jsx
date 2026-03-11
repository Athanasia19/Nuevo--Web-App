import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const UserContext = createContext()
export { UserContext };

const UserProvider = ({ children }) => {
   const navigate = useNavigate();

   const [auth, setAuth] = useState({});
   const [token, setToken] = useState(localStorage.getItem("token"));

   // console.log(token);
   useEffect(() => {
      if (!token && !auth) {
         navigate("/login");
      }
      else if (token && auth) {
         navigate("/");
      }
   }, [token])

   return (
      <UserContext value={{ auth, setAuth, token, setToken }}>
         {children}
      </UserContext>
   );
}

export default UserProvider;
