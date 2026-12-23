import { cookies } from "next/headers";

export const POST = async (req: Request) => {
  cookies().set({
    name: "AuthToken",
    value: "",
    expires: new Date(0),
    httpOnly: true,
    maxAge: 0,
    path: "/",
    secure: true,
    sameSite: "lax",
  });
  return new Response(null, { status: 200 });
};
