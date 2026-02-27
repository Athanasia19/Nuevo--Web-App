import { useQueryClient, useMutation } from "@tanstack/react-query";
import { userLogin } from "../services/api/userApi";


export const useLogin = (options) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: ["userLogin"],
      mutationFn: (userLogin),
      onSuccess: (data, variables, context) => {
         queryClient.invalidateQueries(["userLogin"]);
         options.onSuccess?.(data, variables, context);
      },
      onError: (error, variables, context) => {
         options.onError?.(error, variables, context);
      },
   })
};


