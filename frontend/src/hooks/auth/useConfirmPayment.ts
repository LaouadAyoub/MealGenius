import { useMutation } from "@tanstack/react-query";
import { confirmAccess, resetPassword, setupPassword, setupUsername } from "~/services/auth/auth.service";
import type {
  ConfirmAccessRequest,
  ConfirmAccessResponse,
  MessageResponse,
  ResetPasswordRequest,
} from "~/services/auth/type";

export const CONFIRM_ACCESS_MUTATION_ID = "confirm-payment";

export const useConfirmAccess = () => {
  return useMutation<ConfirmAccessResponse, Error, ConfirmAccessRequest>({
    mutationKey: [CONFIRM_ACCESS_MUTATION_ID],
    mutationFn: async (input) => {
      return await confirmAccess(input);
    },
  });
};
