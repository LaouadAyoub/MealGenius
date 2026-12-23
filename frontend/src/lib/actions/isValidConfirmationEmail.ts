import { ConfirmEmailResponse } from "~/services/auth/type";

export const isValidConfirmationEmail = async (
  token: string,
  userId: string,
) => {
  "use server";
  const confirmEmail: ConfirmEmailResponse = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/auth/ConfirmEmail`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-cache",
      body: JSON.stringify({
        Token: token,
        UserId: userId,
      }),
    },
  ).then((res) => res.json());

  return confirmEmail;
};
