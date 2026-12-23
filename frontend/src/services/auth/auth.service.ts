import api from "../axios";
import type {
  ConfirmEmailRequest,
  ConfirmEmailResponse,
  ConfirmAccessRequest,
  ForgotPasswordRequest,
  ForgotPasswordResponse,
  LoginEmailRequest,
  LoginEmailResponse,
  LoginPasswordRequest,
  LoginPasswordResponse,
  LoginRequest,
  LoginResponse,
  MessageResponse,
  RegisterRequest,
  ResetPasswordRequest,
  SetupPasswordRequest,
  SetupPasswordResponse,
  SetupUsernameRequest,
  LogoutResponse,
  RegisterResponse,
  ConfirmAccessResponse,
  ResetPasswordResponse,
} from "./type";

export const login = async (
  loginRequest: LoginRequest,
): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>(
    "api/Auth/Login",
    loginRequest,
  );
  return response.data;
};

export const loginEmail = async (
  loginRequest: LoginEmailRequest,
): Promise<LoginEmailResponse> => {
  const response = await api.post<LoginEmailResponse>(
    "api/Auth/LoginEmail",
    loginRequest,
  );
  return response.data;
};

export const loginPassword = async (
  loginRequest: LoginPasswordRequest,
): Promise<LoginPasswordResponse> => {
  const response = await api.post<LoginPasswordResponse>(
    "api/Auth/Login",
    loginRequest,
  );
  return response.data;
};

export const logout = async (): Promise<LogoutResponse> => {
  const response = await api.post<LogoutResponse>("api/Auth/Logout");
  return response.data;
};

export const forgotPassword = async (
  email: string,
): Promise<ForgotPasswordResponse> => {
  const response = await api.post<ForgotPasswordResponse>(
    "api/Auth/ForgotPassword",
    email,
  );
  return response.data;
};

export const demoLogin = async (): Promise<LoginPasswordResponse> => {
  const response = await api.post<LoginPasswordResponse>("api/Auth/DemoLogin");
  return response.data;
};

export const register = async (registerRequest: RegisterRequest): Promise<RegisterResponse> => {
  const response = await api.post<RegisterResponse>("api/MainAPI/RegisterUser", registerRequest);
  return response.data;
};

export const setupUsername = async ({
  UserId,
  UserName,
}: SetupUsernameRequest) => {
  const response = await api.post<MessageResponse>("api/Auth/SetupUsername", {
    UserId,
    UserName,
  });
  return response.data;
};

export const setupPassword = async (
  setupPasswordRequest: SetupPasswordRequest,
): Promise<SetupPasswordResponse> => {
  const response = await api.post<SetupPasswordResponse>(
    "api/Auth/SetupPassword",
    setupPasswordRequest,
  );
  return response.data;
};


export const isValidConfirmationEmail = async (
  token: string,
  userId: string,
) => {
  const confirmEmail: ConfirmEmailResponse = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/auth/ConfirmEmail`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        Token: token,
        UserId: userId,
      }),
    },
  ).then((res) => res.json());

  return confirmEmail;
};


export const resetPassword = async ({
  Token,Password,
}: ResetPasswordRequest)
: Promise<ResetPasswordResponse> => {
  const response = await api.post<ResetPasswordResponse>("api/Auth/ResetPassword", {
    Token,
    Password,
  });
  return response.data;
};


export const confirmAccess = async ({
  Token,
}: ConfirmAccessRequest)
: Promise<ConfirmAccessResponse> => {
  const response = await api.post<ConfirmAccessResponse>("api/Auth/ConfirmAccess", {
    Token,
  });
  return response.data;
};