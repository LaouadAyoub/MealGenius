import { useMutation } from "@tanstack/react-query";
import axios, { AxiosError } from 'axios';
// import { forgotPassword } from "~/lib/actions/forgotPassword";
import { forgotPassword } from "~/services/auth/auth.service";
import { login, loginEmail, loginPassword, demoLogin } from "~/services/auth/auth.service";
import { ForgotPasswordRequest, ForgotPasswordResponse, LoginEmailRequest, LoginEmailResponse, LoginPasswordRequest, LoginPasswordResponse, LoginRequest, LoginResponse } from "~/services/auth/type";

export const LOGIN_MUTATION_ID = "login";
export const LOGIN_EMAIL_MUTATION_ID = "loginEmail";
export const FORGOT_PASSWORD_MUTATION_ID = "forgotPassword";

export const useLogin = () => {
  return useMutation<LoginResponse, Error, LoginRequest>({
    mutationKey: [LOGIN_MUTATION_ID],
    mutationFn: async (input) => {
      return await login(input);
    },
  });
};


export const useLoginEmail = () => {
  return useMutation<LoginEmailResponse, AxiosError, LoginEmailRequest>({
    mutationKey: [LOGIN_EMAIL_MUTATION_ID],
    mutationFn: async (input) => {
      return await loginEmail(input);
    },
  });
};

export const useLoginPassword = () => {
  return useMutation<LoginPasswordResponse, LoginPasswordResponse, LoginPasswordRequest>({
    mutationKey: [LOGIN_MUTATION_ID],
    mutationFn: async (input) => {
      return await loginPassword(input);
    },
  });
};

export const useDemoLogin = () => {
  return useMutation<LoginPasswordResponse, LoginPasswordResponse, void>({
    mutationKey: ["demoLogin"],
    mutationFn: async () => {
      return await demoLogin();
    },
  });
};
export const useForgotPassword = () => {
  return useMutation<ForgotPasswordResponse, Error, string>({
    mutationKey: [FORGOT_PASSWORD_MUTATION_ID],
    mutationFn: async (email) => {
      return await forgotPassword(email);
    },
  });
}