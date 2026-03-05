import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userLogin } from "../../services/api/userApi";


export const useLogin = (options) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: ["userLogin"],
      mutationFn: (userLogin),
      onSuccess: (data) => {
         queryClient.invalidateQueries({ queryKey: ["userProfile"] });
         options.onSuccess?.(data);
      },
      onError: (error) => {
         options.onError?.(error);
      },
   })
};


