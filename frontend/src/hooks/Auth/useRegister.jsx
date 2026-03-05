import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userRegister } from "../../services/api/userApi";


export const useRegister = (options) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: ["userRegister"],
      mutationFn: (userRegister),
      onSuccess: (data, variables, context) => {
         queryClient.invalidateQueries(["userRegister"]);
         options.onSuccess?.(data, variables, context);
      },
      onError: (error, variables, context) => {
         options.onError?.(error, variables, context);
      },
   })
};


