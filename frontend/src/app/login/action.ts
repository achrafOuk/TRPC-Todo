"use server";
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
    login = await client.Auth.Login.mutate({ email, password });
    console.log("login:", login.success);
    const cookieStore = await cookies();
    // token set by the backend
    const token = cookieStore.get("token")?.value;
    console.log("cookies from server:", token);
    if (login?.token)
      {
        cookieStore.set({
          name: 'token',
          value: login.token,
          httpOnly: true,
          secure: false,
          sameSite: 'lax',
          maxAge: 60 * 60 * 24 * 7, // 7 days
          path: '/',
        });
      }
    else
      console.log("token failed");
  } catch (e: any) {
    console.log("error:", e);
    return Error(e);
  }
  return "true";
}
