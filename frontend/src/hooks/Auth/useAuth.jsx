import { useQuery } from "@tanstack/react-query";
import { userProfile } from "../../services/api/userApi";

const useAuth = () => {

   return useQuery({
      queryKey: ["userProfile"],
      queryFn: () => userProfile(),
      placeholderData: [],
   });
}

export default useAuth;
