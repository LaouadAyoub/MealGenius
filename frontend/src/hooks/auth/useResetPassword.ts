import { useMutation } from "@tanstack/react-query";
import { resetPassword, setupPassword, setupUsername } from "~/services/auth/auth.service";
import type {
  MessageResponse,
  ResetPasswordRequest,
  ResetPasswordResponse,
} from "~/services/auth/type";

export const RESET_PASSWORD_MUTATION_ID = "reset-password";

export const useResetPassword = () => {
  return useMutation<ResetPasswordResponse, Error, ResetPasswordRequest>({
    mutationKey: [RESET_PASSWORD_MUTATION_ID],
    mutationFn: async (input) => {
      return await resetPassword(input);
    },
  });
};
