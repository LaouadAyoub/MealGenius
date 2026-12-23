"use client";


import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { logout } from "~/services/auth/auth.service";
import { LogoutResponse } from "~/services/auth/type";

export const LOGOUT_MUTATION_ID = "logout";

export const useLogout = () => {
  return useMutation<LogoutResponse, Error, void>({
    mutationKey: [LOGOUT_MUTATION_ID],
    mutationFn: async () => {
      return await logout();
    },
  });
};
