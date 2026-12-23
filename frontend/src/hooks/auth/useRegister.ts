import { useMutation } from "@tanstack/react-query";
import { register } from "~/services/auth/auth.service";
import { RegisterRequest, RegisterResponse } from "~/services/auth/type";

export const REGISTER_MUTATION_ID = "register";

export const useRegister = () => {
  return useMutation<RegisterResponse, Error, RegisterRequest>({
    mutationKey: [REGISTER_MUTATION_ID],
    mutationFn: async (input) => {
      return await register(input);
    },
  });
};
