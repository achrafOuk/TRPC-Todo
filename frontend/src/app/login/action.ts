"use server";
// import { createServerTRPCClient } from "@/utils/trpc_client";
// import { getServerTRPCClient } from "@/utils/trpc_client";
import { client } from "@/utils/trpc_client";
import { cookies } from "next/headers";

export default async function LoginAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  if (!formData || typeof email !== "string" || typeof password !== "string") {
    return Error("Invalid user input");
  }
  if (password.trim() === "" || password.trim() === "") {
    return Error("Don't leave the email or password empty");
  }
  // check if user is registred in DB
  let login: any;
  try {
  // createServerTRPCClient
    // const client = await createServerTRPCClient()
    login = await client.Auth.Login.mutate({ email, password });
    const cookieStore = await cookies();
    // token set by the backend
    // const token = cookieStore.get("token")?.value;
    // console.log("cookies from server:", token);
    if (login.token)
    {
        cookieStore.set('token', login.token, {
          value: login.token,
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          path: '/',
          maxAge: 7 * 24 * 60 * 60, // 7 days
        })
    }
    else
      return "login failed, please try again"
  } catch (e: any) {
    console.log("error:", e);
    return Error(e);
  }
  return "true";
}
