import { useMutation } from "@tanstack/react-query";
import { setupPassword, setupUsername } from "~/services/auth/auth.service";
import type {
  MessageResponse,
  SetupPasswordRequest,
  SetupPasswordResponse,
  SetupUsernameRequest,
} from "~/services/auth/type";

export const CONFIRM_EMAIL_MUTATION_ID = "confirm-email";

export const useSetupUsername = () => {
  return useMutation<MessageResponse, Error, SetupUsernameRequest>({
    mutationKey: [CONFIRM_EMAIL_MUTATION_ID, "setup-username"],
    mutationFn: async (input) => {
      return await setupUsername(input);
    },
  });
};
export const useSetupPassword = () => {
  return useMutation<SetupPasswordResponse, Error, SetupPasswordRequest>({
    mutationKey: [CONFIRM_EMAIL_MUTATION_ID, "setup-password"],
    mutationFn: async (input) => {
      return await setupPassword(input);
    },
  });
};